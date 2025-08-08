import React, { createContext, useContext, useState } from 'react';

const Statecontext = createContext();

const translation = {
  English: {
    name: 'English',
    welcome: 'Learn in English',
    description: 'Select your preferred language',
    instructions: 'Click the button below to continue',
    footerNote: 'All rights reserved.',
    buttonLabel: 'Continue',
    greeting: 'Hello!',
    error404: 'Page not found',
  },
  Tamil: {
    name: 'தமிழ்',
    welcome: 'தமிழில் கற்றுக்கொள்ளுங்கள்',
    description: 'உங்கள் விருப்ப மொழியைத் தேர்வு செய்யுங்கள்',
    instructions: 'தொடர கீழேயுள்ள பொத்தானை அழுத்தவும்',
    footerNote: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    buttonLabel: 'தொடரவும்',
    greeting: 'வணக்கம்!',
    error404: 'பக்கம் கிடைக்கவில்லை',
  },
  Hindi: {
    name: 'हिन्दी',
    welcome: 'हिंदी में सीखें',
    description: 'अपनी पसंदीदा भाषा चुनें',
    instructions: 'जारी रखने के लिए नीचे दिए गए बटन पर क्लिक करें',
    footerNote: 'सर्वाधिकार सुरक्षित।',
    buttonLabel: 'जारी रखें',
    greeting: 'नमस्ते!',
    error404: 'पृष्ठ नहीं मिला',
  }
};

const Provider = ({ children }) => {
  const [current, nextstate] = useState('English');

  const changestate = (lang) => {
    nextstate(lang);
  };

  return (
    <Statecontext.Provider value={{ current, changestate, translation }}>
      {children}
    </Statecontext.Provider>
  );
};

const Change = () => {
  const { current, translation } = useContext(Statecontext);

  return (
    <div className="bg-white shadow-md rounded-lg p-6 max-w-xl mx-auto mt-10 text-center space-y-4">
      <h2 className="text-3xl font-bold text-blue-700">{translation[current].welcome}</h2>
      <p className="text-gray-600">{translation[current].description}</p>
      <p className="text-sm text-gray-500 italic">{translation[current].instructions}</p>
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded shadow">
        {translation[current].buttonLabel}
      </button>
      <footer className="text-xs text-gray-400 mt-4">{translation[current].footerNote}</footer>
      <h3 className="text-xl text-green-600 font-semibold">{translation[current].greeting}</h3>
    </div>
  );
};

const Changelanguage = () => {
  const { changestate, translation } = useContext(Statecontext);
  const array = ['English', 'Tamil', 'Hindi'];

  return (
    <div className="flex justify-center gap-4 mt-6">
      {array.map((lang) => (
        <button
          key={lang}
          onClick={() => changestate(lang)}
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md shadow text-sm font-medium"
        >
          {translation[lang].name}
        </button>
      ))}
    </div>
  );
};

const UseContext = () => {
  return (
    <Provider>
      <Change />
      <Changelanguage />
    </Provider>
  );
};

export default UseContext;
