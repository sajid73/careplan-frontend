import { Button, Checkbox, Modal } from "antd";
import { useContext, useState } from "react";
import { AppContext } from "../../../states/app.context";

const SingleVisit = ({ code, handleVisits, item }: any) => {
    const { visit, selectedCode } = useContext(AppContext);
    const [checkedList, setCheckedList] = useState(selectedCode[item][code.id].visits);
    const [checkAll, setCheckAll] = useState(false);
    const [visible, setVisible] = useState(false);
    const onCheckAllChange = (e: any) => {
        setCheckedList(e.target.checked ? Array.from({ length: visit }, (_, i) => i + 1) : []);
        setCheckAll(e.target.checked);
    };
    return (
        <>
            <div style={{ margin: '5px 0' }} key={code.id}>{code.code}
                <Button style={{ marginLeft: '5px' }} onClick={() => setVisible(true)}>{selectedCode[item][code.id].visits.length || 0}</Button>
            </div>
            <Modal title={`select visit for ${code.code}`} visible={visible} onOk={() => { setVisible(false) }} onCancel={() => setVisible(false)}>
                <Checkbox style={{ marginBottom: "1rem" }} onChange={onCheckAllChange} checked={checkAll}>
                    Check all
                </Checkbox>
                <Checkbox.Group value={checkedList} onChange={(e) => handleVisits(e, code.id)} options={Array.from({ length: visit }, (_, i) => i + 1)} /> <br />
            </Modal>
        </>
    );
};

export default SingleVisit;