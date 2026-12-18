import '../../styles/ItemCardYard.less';
import type { YardItem } from '../../types/YardItem';
import Button from '../../components/Button';

type Props = {
    item: YardItem;
    onSignIn: (item: YardItem) =>  void;
    trainingLevel?: string;
}

function ItemCardYard(props: Props) {
    return (
        <div className="item-container">
            <div className="field-container">
                <p className="field-name">Title:</p>
                <p className="field-value">{props.item.title}</p>
            </div>
            <div className="field-container">
                <p className="field-name">Instructor:</p>
                <p className="field-value">{props.item.instructor.name}</p>
            </div>
             <div className="field-container">
                <p className="field-name">Date:</p>
                <p className="field-value">{props.item.date}</p>
            </div>
             <div className="field-container">
                <p className="field-name">Description:</p>
                <p className="field-value">{props.item.subject}</p>
            </div>
             <div className="field-container">
                <p className="field-name">Gear:</p>
                <p className="field-value">{props.item.armory.name}</p>
            </div>
             <div className="field-container">
                <p className="field-name">New training level:</p>
                <p className="field-value">{props.trainingLevel} {'>'} {props.item.newTrainingLevel.name}</p>
            </div>

            <Button title="Sign in" className="sign-in-button" onSelect={() => props.onSignIn(props.item)} />
        </div>
    ) 
}

export default ItemCardYard;
