import { create } from 'zustand';

type userState = {

    /**
    * greenMode is a variable for toggling green mode.
    * @type {boolean}
    */
    greenMode: boolean;


    isLoggedIn: boolean;

}

type userAction = {

    /**
   * Sets the green mode button to the given boolean parameter. Will remove pictures on Diary-objects
   * and replace with Alt text, and remove hovering effects if set to true. If set to false, the website is as usual.
   */
  setGreenMode: (greenMode: boolean) => void;

  setIsLoggedIn: (isLoggedIn: boolean) => void;
    
}

export const useUserSettingsStore = create<userState & userAction>((set) => ({
    greenMode: localStorage.getItem('greenMode') === 'true',
    isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
    setGreenMode: (greenMode: boolean) => set(() => ({ greenMode })),
    setIsLoggedIn: (isLoggedIn: boolean) => set(() => ({isLoggedIn})),
}));