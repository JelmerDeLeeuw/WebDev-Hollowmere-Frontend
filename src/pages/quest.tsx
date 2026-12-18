import { useEffect, useState } from 'react';
import Frame from '../components/Frame';
import useQuest from '../hooks/useQuest';
import ItemCardQuest from '../components/ItemCards/itemCardQuest';
import type { QuestItem } from '../types/QuestItem';
import '../styles/Quest.less';


function Quest() {
    const { fetchQuest, questItems, signIn } = useQuest();
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        fetchQuest();
    }, [submitted]);

    async function handleSignIn(quest: QuestItem) {
        try {
            const response = await signIn(quest.id);

            if(response) {
                setSubmitted(true);
            }
        } catch(e) {
            console.log(e);
        }
    }

    console.log(questItems);
    return(
        <div className="quest-page">
            <div className="main">
                <div className="quest-container">
                    <Frame title="Quests">
                        <div className="quest-items-container">
                            {questItems.map((item) => (
                                <ItemCardQuest key={item.id} item={item} onSignIn={handleSignIn}/> 
                            ))}
                        </div>
                    </Frame>
                </div>
            </div>
        </div>
    )

}

export default Quest;