import { Checkbox, Modal } from 'antd';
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
    const handleOk = async () => {
        // console.log("OK clicked!");
    }
    const handleCheck = (e: any, code: any) => {
        // console.log(e.target.checked, code.code);
        // if (code.category === 'X-rays') {
        //     setSelectedCode({
        //         ...selectedCode, XRays: [...selectedCode.XRays, { id: code._id, visits: [] }]
        //     })
        // } else if (code.category === "Add Ons") {
        //     setSelectedCode({
        //         ...selectedCode, AddOns: [...selectedCode.AddOns, { id: code._id, visits: [] }]
        //     })
        // } else {
        //     setSelectedCode({ ...selectedCode, [item]: [...selectedCode[item], { id: code._id, visits: [] }] })
        // }
        if (e.target.checked === true) {
            setSelectedCode({ ...selectedCode, [catName]: [...selectedCode[catName], { id: code._id, code: code.code, visits: [] }] });
        } else {
            const newArr = selectedCode[catName].filter((el: any) => {
                el.id === code._id
            })
            console.log(newArr);
            setSelectedCode({ ...selectedCode, newArr });
        }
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
        <>
            <div style={{ display: 'flex', alignItems: 'baseline' }}><h4 style={{ marginRight: '5px' }}>{item}</h4> <BsPlusCircle style={{ cursor: 'pointer' }} onClick={() => setVisible(true)} /></div>
            <Modal title={`${item} list`} visible={visible} onOk={handleOk} onCancel={() => setVisible(false)}>
                {
                    codeList.map((code) => (
                        <div key={code._id}><Checkbox onChange={(e) => handleCheck(e, code)}>{code.code}</Checkbox></div>
                    ))
                }
                {
                    selectedCode[catName].map((code: any) => (
                        <p key={code.id}>{code.code}</p>
                    ))
                }
            </Modal>
        </>
    );
};

export default CodeCategory;