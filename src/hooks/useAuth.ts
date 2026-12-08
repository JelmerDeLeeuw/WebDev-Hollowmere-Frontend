import { useSearchParams } from 'react-router-dom';
import { useState } from 'react'; 


export default function useAuth() {
    const [searchParams] = useSearchParams();
    const [memberId, setMemberId] = useState();
    const [memberName, setMemberName] = useState();
    const [trainingLevel, setTrainingLevel] = useState();

    const jwt = searchParams.get("jwt");
    
    const decodeJwt = () => {
        if(!jwt) {
            return null;
        }

        const payload = jwt.split('.')[1];
        return JSON.parse(atob(payload));
    }

    const getUserId = () => {
        const decoded = decodeJwt();
        setMemberId(decoded.user_id);
    }

    const getMembername = () => {
        const decoded = decodeJwt();
        if(decoded != null) {
            setMemberName(decoded.member_name);
        } 
    }   

    const getTrainingLevel = () => {
        const decoded = decodeJwt();
        if(decoded != null) {
            setTrainingLevel(decoded.member_training_level);
        }
    }   
    
    return {
        jwt,
        memberId,
        memberName,
        trainingLevel,
        getUserId,
        getMembername,
        getTrainingLevel,
    }
}
