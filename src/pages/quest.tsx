import { useEffect } from 'react';
import Frame from '../components/Frame';
import useQuest from '../hooks/useQuest';
import ItemCardQuest from '../components/ItemCards/itemCardQuest';

function Quest() {
    const { fetchQuest, questItems } = useQuest();

    useEffect(() => {
        fetchQuest();
    }, []);

    console.log(questItems);
    return(
        <div className="archive-page">
            <div className="main">
                <div className="archive-container">
                    <Frame title="Quests">
                        <div className="archive-items-container">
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