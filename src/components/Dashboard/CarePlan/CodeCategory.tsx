import { Checkbox, InputNumber, Modal } from 'antd';
import React, { useContext, useEffect, useState } from 'react';
import { BsPlusCircle } from 'react-icons/bs';
import { queryCode } from '../../../api';
import { AppContext } from '../../../states/app.context';

const CodeCategory = ({ item }: any) => {
    const { selectedCode, setSelectedCode } = useContext(AppContext);

    const [visible, setVisible] = useState(false);
    const [codeList, setCodeList] = useState<any[]>([]);
    let catName = item;
    if (item === "Add Ons") {
        catName = "AddOns";
    } else if (item === "X-rays") {
        catName = "XRays";
    }
    const handleCheck = (e: any, code: any) => {
        if (e.target.checked === true) {
            setSelectedCode({
                ...selectedCode, [catName]: { ...selectedCode[catName], [code.code]: { code: code.code, id: code._id, visits: 0 } }
            });
        } else {
            delete selectedCode[catName][code.code]
            setSelectedCode({ ...selectedCode, [catName]: { ...selectedCode[catName] } });
        }
    }
    const handleVisits = (e: any, co: any) => {
        const code = co.toString();
        setSelectedCode({
            ...selectedCode, [catName]: { ...selectedCode[catName], [code]: { ...selectedCode[catName][code], visits: e } }
        })
    }
    const firstLoad = async () => {
        const response = await queryCode({ category: item });
        if (response.status === 200) {
            setCodeList(response?.data.codeList);
        }
    }
    useEffect(() => {
        firstLoad();
    }, [selectedCode]);
    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'baseline' }}><h4 style={{ marginRight: '5px' }}>{item}</h4> <BsPlusCircle style={{ cursor: 'pointer' }} onClick={() => setVisible(true)} /></div>
            <Modal title={`${item} list`} visible={visible} onOk={() => { setVisible(false) }} onCancel={() => setVisible(false)}>
                {
                    codeList.map((code) => (
                        <div key={code._id}><Checkbox onChange={(e) => handleCheck(e, code)} defaultChecked={selectedCode[catName][code.code] || false}>{code.code}</Checkbox></div>
                    ))
                }
            </Modal>
            <div>
            </div>
            {
                Object.values(selectedCode[catName]).map((item: any) => (
                    <p style={{ margin: '5px 0' }} key={item.id}>{item.code}  <InputNumber min={0} onChange={(e) => { handleVisits(e, item.code) }} defaultValue={item.visits || 0} /></p>
                ))
            }
        </div >
    );
};

export default CodeCategory;