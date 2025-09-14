import { useState } from "react";

export function Player({name , symbol , isActive , onChangeName}){
    const [isClicked , setClicked] = useState(false);
    const [nameChanged , setNameChanged] = useState(name);
    
    function handleClick(){
        setClicked((isEditing)=> !isEditing);
    
        if(isClicked){
        onChangeName(symbol , nameChanged);

        }
    }

    function handleChange(event){
        let value =  event.target.value
        setNameChanged(value)

    }
    
    let content = <span className="player-name">{nameChanged}</span>
    if(isClicked){
        content = <input type="text" onChange={handleChange} placeholder={nameChanged} />
    }

    return (
        <li className={isActive ? "active" : undefined}>
            <span className="player">
              {content}
              
              <span className="player-symbol" >{symbol}</span>
            </span>
            <button onClick={handleClick}>{!isClicked ? "Edit" : "Save"}</button>

          </li>
    );
}