import { useReducer, useState } from "react";


const add = (mode) => document.body.classList.add(mode);
const remove = (mode) => document.body.classList.remove(mode);

const LightMode = "Light-Mode";
const DarkMode = "Dark-Mode";


function getMetaTheme() {
    // const meta = document.querySelector('meta[name="color-scheme"]');
    // if (meta.content === "light") return "light";
    // if (meta.content === "dark") return "dark";
    // return "light";
}

function inverse(theme) {
    return theme === "light" ? "dark" : "light";
}

function setTheme(value) {
    switch (value) {
        case "default":
            remove(DarkMode);
            remove(LightMode);
            return { value: "default", absolute: getMetaTheme() };
        case "light":
            remove(DarkMode);
            add(LightMode);
            return { value: "light", absolute: "light" };
        case "dark":
            remove(LightMode);
            add(DarkMode);
            return { value: "dark", absolute: "dark" };
    }
}


function themeReducer(theme, action) {
    switch (action.type) {
        case "set": {
            return setTheme(action.value);
        }
        case "switch": {
            const newTheme = inverse(theme.absolute);
            return setTheme(newTheme);
        }
    }
}

function useTheme(initial) {
    return useReducer(themeReducer, setTheme(initial));
}

export default useTheme;