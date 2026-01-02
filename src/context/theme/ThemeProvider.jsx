import { useState } from "react"
import { ThemeContext } from "./ThemeContext"

const ThemeProvider = ({children})=>{

    const [theme,setTheme] = useState('light')

    const toggle = ()=>{
        setTheme(prevTheme =>(prevTheme === 'light'? "dark": "light"))
    }

    return (
    <ThemeContext.Provider value={{theme, toggle}}>
        {children}
    </ThemeContext.Provider>)
}

export default ThemeProvider