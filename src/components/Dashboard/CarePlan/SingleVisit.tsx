import { Button, Checkbox, Modal } from "antd";
import { useContext, useState } from "react";
import { AppContext } from "../../../states/app.context";

const SingleVisit = ({ code, handleVisits, item }: any) => {
    const { visit, selectedCode } = useContext(AppContext);
    const [visible, setVisible] = useState(false);
    // console.log(selectedCode[item][code.id].visits.length);
    return (
        <>
            <div style={{ margin: '5px 0' }} key={code.id}>{code.code}
                <Button style={{marginLeft: '5px'}} onClick={() => setVisible(true)}>{selectedCode[item][code.id].visits.length || 0}</Button>
            </div>
            <Modal title={`select visit for ${code.code}`} visible={visible} onOk={() => { setVisible(false) }} onCancel={() => setVisible(false)}>
                <Checkbox.Group defaultValue={selectedCode[item][code.id].visits} onChange={(e) => handleVisits(e, code.id)} options={Array.from({ length: visit }, (_, i) => i + 1)} /> <br />
            </Modal>
        </>
    );
};

export default SingleVisit;