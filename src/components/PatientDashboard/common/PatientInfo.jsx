import { Input } from 'antd';
import { useContext } from 'react';
import { AppContext } from '../../../states/app.context';

const PatientInfo = () => {
    const { user, loading, getPatient, patient } = useContext(AppContext);
    return (
        <div style={{borderBottom: "2px solid black", padding: '5px'}}>
            <label>
                Patient Name:{" "}
                <Input value={`${patient?.firstName} ${patient?.lastName}`} style={{ width: "200px" }} />
            </label>
            <label style={{marginLeft: "10%"}}>
                DOB <input type="date" id="dob" name="dob" style={{height: "2rem"}} defaultValue={patient?.dob?.slice(0, 10)} disabled />
            </label>
        </div>
    );
};

export default PatientInfo;