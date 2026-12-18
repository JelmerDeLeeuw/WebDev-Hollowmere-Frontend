import '../../styles/ItemCardQuest.less';
import Button from '../../components/Button';
import type { QuestItem } from '../../types/QuestItem';

type Props = {
    item: QuestItem;
    onSignIn: (item: QuestItem) => void;
}

function ItemCardQuest(props: Props) {
    return (
        <div className="item-card-quest">
            <div className="field-container">
                <p className="field-name">Title</p>
                <p className="field-value">{props.item.title}</p>
            </div>
            <div className="field-container">
                <p className="field-name">Village</p>
                <p className="field-value">{props.item.villageName}</p>
            </div>
            <div className="field-container">
                <p className="field-name">Description of area:</p>
                <p className="field-value">{props.item.areaDescription}</p>
            </div>
            <div className="field-container">
                <p className="field-name">Creature</p>
                <p className="field-value">{props.item.creature.name}</p>
            </div>
            <div className="field-container">
                <p className="field-name">Departure day</p>
                <p className="field-value">{props.item.date}</p>
            </div>
            <div className="field-container">
                <p className="field-name">Duration</p>
                <p className="field-value">{props.item.durationDays}</p>
            </div>
            <div className="field-container">
                <p className="field-name">Places left</p>
                <p className="field-value">{props.item.placesLeft}</p>
            </div>
            <div className="field-container">
                <p className="field-name">Training level</p>
                <p className="field-value">{props.item.trainingLevel.name}</p>
            </div>

            <Button title="Sign in" className="sign-in-button" onSelect={() => props.onSignIn(props.item)}/> 
        </div>
    );
}

export default ItemCardQuest;
