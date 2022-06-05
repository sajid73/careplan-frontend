import { InputNumber } from 'antd';
import React, { useContext, useEffect, useState } from 'react';
import { getACode } from '../../api';
import { AppContext } from '../../states/app.context';

const SingleCodeDetails = ({ data }: any) => {
    const { feeSchedule, defaultFS } = useContext(AppContext);
    const [codeDetails, setCodeDetails] = useState();
    const gettingCodeDetails = async () => {
        const res = await getACode(data.id);
        setCodeDetails(res?.data);
    }
    useEffect(() => {
        gettingCodeDetails();
    }, [])
    return (
        <tr>
            <td>{data.code}</td>
            <td><InputNumber defaultValue={data.visits} min={0} /></td>
            {/* <td>{data.amount[feeSchedule] || data.amount[defaultFS._id] || 35}</td> */}
            <td>{45}</td>
        </tr>
    );
};

export default SingleCodeDetails;