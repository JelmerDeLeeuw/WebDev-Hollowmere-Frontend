import Frame from '../components/Frame';
import Table from '../components/Table';
import { useEffect, useState, useMemo } from 'react'; 
import '../styles/Member.less';
import useAuth from '../hooks/useAuth';
import useBorrowed from '../hooks/useBorrowed';
import type { BorrowedItem } from '../types/BorrowedItem';


function Member() {
    const { fetchBorrowedItem, borrowedItems, returnBorrowedItem} = useBorrowed();
    const { getUserId, getTrainingLevel, getMembername, memberName, trainingLevel, memberId} = useAuth();
    const [borrowSubmitted, setBorrowSubmitted] = useState(false);

    const dataDrafts = [
        {
            id: 'drafts',
            values: [
                { label: '12-11-2026' },
                { label: 'testing' },
                { label: 'test' },
            ],
        },
        {
            id: 'drafts',
            values: [
                { label: '17-11-2026' },
                { label: 'testing2' },
                { label: 'test2' },
            ],
        },
        {
            id: 'drafts',
            values: [
                { label: '21-11-2026' },
                { label: 'testing3' },
                { label: 'test3' },
            ],
        },
    ];

    const dataDrills = [
        {
            id: 'drills',
            values: [
                { label: '12-11-2026' },
                { label: 'testing' },
                { label: 'test' },
            ],
        },
        {
            id: 'drills',
            values: [
                { label: '17-11-2026' },
                { label: 'testing2' },
                { label: 'test2' },
            ],
        },
        {
            id: 'drills',
            values: [
                { label: '21-11-2026' },
                { label: 'testing3' },
                { label: 'test3' },
            ],
        },
    ];

    const dataQuests = [
        {
            id: 'quests',
            values: [
                { label: 'Test quest' },
                { label: 'Test village' },
                { label: '21-10-2026' },
                { label: '8 days' },
            ],
        },
        {
            id: 'quests',
            values: [
                { label: 'Test quest2' },
                { label: 'Test village2' },
                { label: '7-11-2026' },
                { label: '4 days' },
            ],
        },
        {
            id: 'quests',
            values: [
                { label: 'Test quest3' },
                { label: 'Test village3' },
                { label: '12-11-2026' },
                { label: '2 days' },
            ],
        },
    ];

    useEffect(() => {
        getUserId();
        getMembername();
        getTrainingLevel();
    }, []);   

    useEffect(() => {
        if(memberId) {
            fetchBorrowedItem(memberId);
        } 
    }, [memberId, borrowSubmitted]); 

    async function handleReturnBorrowed(borrowedId: number) {
        try {
            const response = await returnBorrowedItem(borrowedId);

            if(response) {
                setBorrowSubmitted(true); 
            }
        } catch(e) {
            console.log(e);
        }
    }

    const borrowRows = useMemo(() => {
        return borrowedItems.map((item) => ({
            id: item.id,
            values: [
                { label: item.armory.name },
                { label: item.armory.trainingLevel.name},
                { label: item.start },
                { label: item.end }
            ]
        }));
    }, [borrowedItems]);

    return (
        <div className="member-page">
            <div className="main">
                <div className="user-info-container">
                    <Frame title = "User info">
                        <div className="user-info-items-container">
                            <p>Name: {memberName}</p>
                            <p>Training level: {trainingLevel}</p>
                        </div>
                    </Frame>
                </div>

                <div className="table-container">
                    <div className="draft-reports-container">
                        <Frame title = "Draft reports">
                            <div className= "draft-reports-table-container">
                                <Table 
                                    headers={["Date", "Name", "Region", ""]} 
                                    rows={dataDrafts}
                                    showButton= {true}
                                    buttonLabel= "Edit">
                                </Table>
                            </div>
                        </Frame>
                    </div>

                    <div className="borrowed-items-container">
                        <Frame title = "Borrowed items">
                            <div className= "borrowed-items-table-container">
                                <Table 
                                    headers={["Name", "Training level", "Start", "End", ""]} 
                                    rows={borrowRows}
                                    showButton= {true}
                                    buttonLabel= "Return"
                                    action={handleReturnBorrowed}/>
                            </div>
                        </Frame>
                    </div>

                    <div className="drills-container">
                        <Frame title = "Drills">
                            <div className= "drills-table-container">
                                <Table 
                                    headers={["Date", "Title", "Gear", ""]} 
                                    rows={dataDrills}
                                    showButton= {true}
                                    buttonLabel= "Edit">
                                </Table>
                            </div>
                        </Frame>
                    </div>

                    <div className="my-quests-container">
                        <Frame title = "My quests">
                            <div className= "my-quests-table-container">
                                <Table 
                                    headers={["Quest name", "Village", "Departure day", "Duration"]}
                                    rows={dataQuests}/>
                            </div>
                        </Frame>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Member;