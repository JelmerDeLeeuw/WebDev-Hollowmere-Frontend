import { useEffect, useState } from 'react';
import '../styles/Yard.less';
import useYard from '../hooks/useYard';
import ItemCardYard from '../components/ItemCards/ItemCardYard';
import Frame from '../components/Frame';
import useAuth from '../hooks/useAuth';
import type { YardItem } from '../types/YardItem';

function Yard() {
    const { fetchYard, drills, signIn } = useYard();
    const { getTrainingLevel, trainingLevel} = useAuth();
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        getTrainingLevel();
    }, []);

    useEffect(() => {
        fetchYard();
    }, [submitted]);

    async function handleSignIn(item: YardItem) {
        try {
            const response = await signIn(item);

            if(response) {
                setSubmitted(true);
            }
        } catch(e) {
            console.log(e);
        }
    }

    return (
        <div className="yard-page">
            <div className="main">
                <div className="yard-container">
                    <Frame title="Drills">
                        <div className="yard-items-container">
                            {drills.map((item) => (
                                <ItemCardYard key={item.id} item={item} trainingLevel={trainingLevel} onSignIn={handleSignIn}/>
                            ))}
                        </div>
                    </Frame>
                </div>
            </div>
        </div>
    )

}

export default Yard;
