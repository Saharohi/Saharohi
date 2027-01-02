export default [
  'Your name / तुमचे नाव',
  'Phone number / फोन नंबर',
  'Business name / व्यवसायाचे नाव',
  'City / शहर',
  'Type of business / व्यवसायाचा प्रकार',
  'How long have you been in business? / व्यवसाय किती वर्षांपासून सुरू आहे?',
  'Products or services / उत्पादने किंवा सेवा',
  'Where do you operate? / व्यवसाय कुठून करता?',
  'Website or social profile / वेबसाइट किंवा सोशल मीडिया लिंक',
  'Would you like to give a short audio or video interview for Saharohi’s social media? / सह आरोहीच्या सोशल मीडियासाठी छोटी मुलाखत द्यायला आवडेल का?'
].map((label,i)=>({key:String(i),label,options:i===7?['Home / घर','Shop / दुकान','Exhibition / प्रदर्शन','Online / ऑनलाइन','Office / कार्यालय','Other / इतर']:i===9?['Yes / होय','No / नाही']:[]}));
