import { useEffect } from 'react';
import Frame from '../components/Frame';
import useQuest from '../hooks/useQuest';
import ItemCardQuest from '../components/ItemCards/itemCardQuest';
import '../styles/Quest.less';


function Quest() {
    const { fetchQuest, questItems } = useQuest();

    useEffect(() => {
        fetchQuest();
    }, []);

    console.log(questItems);
    return(
        <div className="quest-page">
            <div className="main">
                <div className="quest-container">
                    <Frame title="Quests">
                        <div className="quest-items-container">
                            {questItems.map((item) => (
                                <ItemCardQuest key={item.id} item={item} /> 
                            ))}
                        </div>
                    </Frame>
                </div>
            </div>
        </div>
    )

}

export default Quest;