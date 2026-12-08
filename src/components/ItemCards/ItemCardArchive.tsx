import '../../styles/ItemCardArchive.less';
import type ArchiveItem from '../../types/ArchiveItem';

type Props = {
    item: ArchiveItem;
}

function ItemCardArchive(props: Props) {
    return (
        <div className="item-card-archive">
            <div className="field-container">
                <p className="field-name">Quest Leader:</p>
                <p className="field-value">{props.item.member.name}</p>
            </div>
            <div className="field-container">
                <p className="field-name">Region:</p>
                <p className="field-value">{props.item.quest.villageName}</p>
            </div>
            <div className="field-container">
                <p className="field-name">Day of Departure:</p>
                <p className="field-value">{props.item.quest.date}</p>
            </div>
            <div className="field-container">
                <p className="field-name">What happend</p>
                <p className="field-value">{props.item.description}</p>
            </div>
            <div className="field-container">
                <p className="field-name">Creatures encountered:</p>
                <p className="field-value">{props.item.creature.name}</p>
            </div>
        </div>
    );
}

export default ItemCardArchive;
