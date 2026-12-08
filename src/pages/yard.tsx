import { useEffect } from 'react';
import '../styles/Yard.less';
import useYard from '../hooks/useYard';
import ItemCardYard from '../components/ItemCards/ItemCardYard';
import Frame from '../components/Frame';

function Yard() {
    const { fetchYard, drills } = useYard();

    useEffect(() => {
        fetchYard(); 
    }, []);

    return (
        <div className="yard-page">
            <div className="main">
                <div className="yard-container">
                    <Frame title="Drills">
                        <div className="yard-items-container">
                            {drills.map((item) => (
                                <ItemCardYard key={item.id} item={item} />
                            ))}
                        </div>
                    </Frame>
                </div>
            </div>
        </div>
    )

}

export default Yard;
