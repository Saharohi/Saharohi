const TAB = 'Website Responses';
const HEAD = ['Received','Request ID','Email (self-reported)','Name','Phone','Business','City','Type','Duration','Products or services','Operates from','Social link','Interview interest'];

function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(TAB) || book.insertSheet(TAB);
  if (!sheet.getLastRow()) {
    sheet.appendRow(HEAD);
    sheet.setFrozenRows(1);
    sheet.getRange(1,1,1,HEAD.length).setBackground('#8D4624').setFontColor('#ffffff');
  }
  if (sheet.getRange(1,1,1,HEAD.length).getValues()[0].join('|') !== HEAD.join('|')) throw Error('Unexpected sheet headers');
  PropertiesService.getScriptProperties().setProperty('BOOK',book.getId());
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const invalid = () => reply({ok:false,error:'invalid'});
  try {
    if (!e.postData || e.postData.contents.length > 15000) return invalid();
    const {id,values} = JSON.parse(e.postData.contents);
    if (typeof id !== 'string' || !/^[a-f0-9-]{36}$/i.test(id) ||
        !Array.isArray(values) || values.length!==11 ||
        values.some((v,i)=>typeof v!=='string'||!v.trim()||v.length>(i===7?3000:500))) return invalid();
    const data = values.map(v=>v.trim());
    if (!/^[^@\s]+@[^@\s]+$/.test(data[0]) || data[0].length>254 ||
        !/^(?:\+91 ?|0)?[0-9]{10}$/.test(data[2]) ||
        !['Home / घर','Shop / दुकान','Exhibition / प्रदर्शन','Online / ऑनलाइन','Office / कार्यालय','Other / इतर'].includes(data[8]) ||
        !['Yes / होय','No / नाही'].includes(data[10])) return invalid();
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('BOOK')).getSheetByName(TAB);
      const n = sheet.getLastRow();
      if (!n) throw Error('Run setup');
      const found = n>1 && sheet.getRange(2,2,n-1,1).createTextFinder(id).matchEntireCell(true).findNext();
      if (!found) {
        if (n === sheet.getMaxRows()) sheet.insertRowsAfter(n,100);
        sheet.getRange(n+1,1,1,HEAD.length).setNumberFormat('@')
          .setValues([[new Date().toISOString(),id,...data.map(v=>/^[=+@-]/.test(v)?"'"+v:v)]]);
        SpreadsheetApp.flush();
      }
      return reply({ok:true,id});
    } finally { lock.releaseLock(); }
  } catch (_) { return reply({ok:false,error:'unconfirmed'}); }
}
