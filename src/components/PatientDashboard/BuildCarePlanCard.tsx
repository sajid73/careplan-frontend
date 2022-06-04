import { Card } from 'antd';
import React from 'react';
import SingleCodeDetails from './SingleCodeDetails';

const BuildCarePlanCard = ({ data, title }: any) => {
    if (data === undefined || Object.keys(data).length === 0) {
        return <p></p>
    }
    return (
        <Card style={{ minWidth: 200, margin: '1rem' }}>
            <table style={{ width: '100%' }}>
                <thead>
                    <tr style={{ fontWeight: 'bold' }}>
                        <td>{title}</td>
                        <td>Qty:</td>
                        <td>Cost</td>
                    </tr>
                </thead>
                <tbody>
                    {
                        Object.values(data).map((el: any) => (
                            <SingleCodeDetails key={el._id} data={el} />
                        ))
                    }
                </tbody>
            </table>
        </Card>
    );
};

export default BuildCarePlanCard;