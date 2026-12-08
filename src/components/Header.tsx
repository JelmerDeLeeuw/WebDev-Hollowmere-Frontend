import '../styles/Header.less';
import Dropdown from './Dropdown';
import Button from './Button';
import { useState } from 'react';
import useNavigation from '../hooks/useNavigation';

function Header() {
    const { goTo } = useNavigation();
    const [chosen, setChosen] = useState("");    

    const dropdownItems = [
        { key: 1, value: 'createDrills', label: 'Create Drills' },
        { key: 2, value: 'editDrills', label: 'Edit Drills' },
        { key: 3, value: 'createGear', label: 'Create Gear' },
        { key: 4, value: 'editGear', label: 'Edit Gear' },
        { key: 5, value: 'logOut', label: 'Logout'},
    ];
    
    return (
        <div className="header-container">
            <div className="upper-header">
                <div className="logo-container">
                    <img src="/src/assets/logo.png" alt="Logo" className="logo" />
                </div>
                <div className="dropdown-container">
                    <Dropdown label="Jelmer de Leeuw" options={dropdownItems} onSelect={setChosen} />
                </div>
            </div>

            <div className="lower-header">
                <div className="buttons">
                    <Button 
                        className="lower-header-button" 
                        title="Armory" 
                        onSelect={() => goTo('armory')}
                    />
                    <Button 
                        className="lower-header-button" 
                        title="Archive"
                        onSelect={() => goTo('archive')}
                    />
                    <Button 
                        className="lower-header-button" 
                        title="Yard"
                        onSelect={() => goTo('yard')}
                    />
                    <Button className="lower-header-button" title="Quests"/>
                    <Button className="lower-header-button" title="Bestiary"/>
                </div>
            </div>
        </div>        
    )
}

export default Header;
