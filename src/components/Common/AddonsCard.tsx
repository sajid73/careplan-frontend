import { Col, Input, Row } from "antd";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../states/app.context";
import { addonsDemoData } from "../../states/demoDb";
import { IExams } from "../../types";

export const AddOnsCard = () => {
  const { selectedAddons, setSelectedAddons } = useContext(AppContext);
  const [total, setTotal] = useState(0);
  const isChecked = (code: number | string): boolean => {
    return !!selectedAddons[code];
  };
  const getTotal = () => {
    const sums = Object.values(selectedAddons).map((item: any) => {
      return item.exam.cost * item.qty;
    });
    setTotal(sums.reduce((sum: number, cost: number) => sum + cost, 0));
  };

  const handleCheck = (e: any, exam: IExams) => {
    const { value, checked } = e.target;
    if (checked) {
      setSelectedAddons({ ...selectedAddons, [value]: { exam, qty: 1 } });
    } else {
      const newSelection = { ...selectedAddons };
      delete newSelection[value];
      setSelectedAddons(newSelection);
    }
  };

  const handleQty = (e: any, code: number | string) => {
    if (selectedAddons[code]) {
      const update = { ...selectedAddons[code], qty: e.target.valueAsNumber };
      setSelectedAddons({ ...selectedAddons, [code]: update });
    }
  };

  useEffect(() => {
    getTotal();
  }, [selectedAddons]);
  return (
    <div className="builder_item">
      <div className="builder_card">
        <p>Add Ons</p>
        <p>Qty</p>
        <p>Cost</p>
      </div>
      {addonsDemoData.map((addons) => (
        <div className="builder_card" key={addons.code}>
          <span className="flex">
            <input
              type="checkbox"
              value={addons.code}
              onClick={(e) => handleCheck(e, addons)}
              checked={isChecked(addons.code)}
              key={addons.code}
            />
            {addons.name}
          </span>
          <span>
            {" "}
            <Input
              size="small"
              disabled={!isChecked(addons.code)}
              type="number"
              onChange={(e) => handleQty(e, addons.code)}
              min={1}
              value={selectedAddons[addons.code]?.qty || 0}
            />{" "}
          </span>
          <span>$ {addons.cost}</span>
        </div>
      ))}
      <Row justify="space-around">
        <Col>
          Total <br />${total}
        </Col>
        <Col>
          1x Payment <br />${total}
        </Col>
        <Col>
          Monthly <br />${total / 4}
        </Col>
      </Row>
    </div>
  );
};
