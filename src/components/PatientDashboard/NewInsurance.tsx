import { Button, Input } from "antd";
import React, { useState } from "react";
import { IInsurance } from "../../types";

const NewInsurance = () => {
  const [insurance, setInsurance] = useState<IInsurance>({} as IInsurance);
  const [edited, setEdited] = useState<IInsurance>({ ...insurance });
  const handleChange = (e: any) => {
    const updated = { ...edited, [e.target.name]: e.target.value };
    setEdited(updated);
  };

  const handleBenefitsType = (e: any) => {
    console.log(e.target.value);
    setEdited({
      ...edited,
      benefitsBase: { type: "Benefit", date: new Date() },
    });
    if (e.target.value === "Calendar") {
      setEdited({
        ...edited,
        benefitsBase: {
          type: "Calendar",
          date: new Date(new Date().getFullYear(), 0, 1),
        },
      });
    }
  };

  const handleBenefitsDate = (e: any) => {
    console.log(e.target.value);
  };
  const updateInsurance = () => {
    console.log(edited);
    console.log("updating insurance..");
  };
  return (
    <form>
      <table>
        <tbody>
          <tr>
            <td>
              <label htmlFor="companyName">Insurance Company</label>
            </td>
            <td>
              <Input
                type="text"
                name="company"
                defaultValue={insurance.company}
                onChange={handleChange}
                id="company"
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="effectiveDate">Effective Date</label>
            </td>
            <td>
              <Input
                type="date"
                placeholder={insurance.effective_date?.toDateString()}
                onChange={handleChange}
                name="effective_date"
                id="effective_date"
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="expirationDate">Expiration Date</label>
            </td>
            <td>
              <Input
                type="date"
                placeholder={insurance.expiration_date?.toDateString()}
                onChange={handleChange}
                name="expiration_date"
                id="expirationDate"
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="individualDeductable">
                Individual Deductable
              </label>
            </td>
            <td>
              <Input
                type="text"
                name="individual_deductable"
                onChange={handleChange}
                defaultValue={insurance.individual_deductable}
                id="individualDeductable"
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="individualDeductableMet">
                Individual Deductable Met
              </label>
            </td>
            <td>
              <Input
                type="text"
                defaultValue={insurance.individual_deductable_Met}
                onChange={handleChange}
                name="individual_deductable_Met"
                id="individualDeductableMet"
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="familyDeductable">Family Deductable</label>
            </td>
            <td>
              <Input
                type="text"
                defaultValue={insurance.family_deductable}
                onChange={handleChange}
                name="family_deductable"
                id="familyDeductable"
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="familyDeductableMet">Family Deductable Met</label>
            </td>
            <td>
              <Input
                type="text"
                onChange={handleChange}
                defaultValue={insurance.family_deductable_Met}
                name="family_deductable_Met"
                id="familyDeductableMet"
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="start_meeting_deductable">
                Do visits start while meeting the deductable
              </label>
            </td>
            <td>
              <select
                name="start_meeting_deductable"
                defaultValue={insurance.start_meeting_deductable}
                id="start_meeting_deductable"
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
                <option value="n/a">Not applicable</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="optionsForBenefits">Benefits based on</label>
            </td>
            <td>
              <select
                name="benefitsBaase"
                onChange={handleBenefitsType}
                defaultValue={edited?.benefitsBase?.type}
                id="optionsForBenefits"
              >
                <option value="Benefit">Benefit Year</option>
                <option value="Calendar">Calendar Year</option>
              </select>
              {edited?.benefitsBase?.type === "Benefit" && (
                <Input
                  onChange={handleBenefitsDate}
                  placeholder={
                    edited?.benefitsBase?.date?.toDateString() ||
                    new Date().toDateString()
                  }
                  type="date"
                />
              )}
            </td>
          </tr>
          <tr>
            <td>Number of Visits allowed</td>
            <td>
              <Input
                type="number"
                min={0}
                onChange={handleChange}
                defaultValue={edited?.visits_allowed}
                name="visits_allowed"
                id="visits_allowed"
              />
            </td>
          </tr>
          <tr>
            <td>Number of Visits used</td>
            <td>
              <Input
                type="number"
                min={0}
                onChange={handleChange}
                defaultValue={edited?.visits_used}
                name="visits_used"
                id="visits_used"
              />
            </td>
          </tr>
          <tr>
            <td>Allowed Percentage</td>
            <td>
              <Input
                type="number"
                min={0}
                onChange={handleChange}
                defaultValue={edited?.allowed_percentage}
                name="allowed_percentage"
                id="allowed_percentage"
              />
            </td>
          </tr>
          <tr>
            <td>Amount Max per visit</td>
            <td>
              <Input
                type="number"
                min={0}
                onChange={handleChange}
                defaultValue={edited?.amount_max_per_visit}
                name="amount_max_per_visit"
                id="amount_max_per_visit"
              />
            </td>
          </tr>
          <tr>
            <td>Visit Co Pay</td>
            <td>
              <Input
                type="number"
                min={0}
                onChange={handleChange}
                defaultValue={edited?.visit_co_pay}
                name="visit_co_pay"
                id="visit_co_pay"
              />
            </td>
          </tr>
          <tr>
            <td>Exam Co Pay</td>
            <td>
              <Input
                type="number"
                min={0}
                onChange={handleChange}
                defaultValue={edited?.exam_co_pay}
                name="exam_co_pay"
                id="exam_co_pay"
              />
            </td>
          </tr>
          <tr>
            <td>Co - Insurance</td>
            <td>
              <Input
                type="number"
                min={0}
                onChange={handleChange}
                defaultValue={edited?.co_insurance}
                name="co_insurance"
                id="co_insurance"
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="xrayCoverage">X-ray coverage</label>
            </td>
            <td>
              <select
                name="x_ray_coverage"
                onChange={handleChange}
                defaultValue={edited?.x_ray_coverage}
                id="xrayCoverage"
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
                <option value="n/a">Not Applicable</option>
              </select>
            </td>
          </tr>
          {edited?.x_ray_coverage === "yes" && (
            <tr>
              <td>X-ray Percent coverage</td>
              <td>
                <Input
                  min={0}
                  defaultValue={edited?.x_ray_percent_coverage}
                  type="number"
                  name="x_ray_percent_coverage"
                  id="x_ray_percent_coverage"
                />
              </td>
            </tr>
          )}
          <tr>
            <td>
              <label htmlFor="xrayDeductable">
                X-rays subject to deductable
              </label>
            </td>
            <td>
              <select name="xrayDeductable" id="xrayDeductable">
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </td>
          </tr>
        </tbody>
        <input type="submit" value="Submit" />
      </table>
      <Button type="primary" onClick={updateInsurance}>
        Update
      </Button>
    </form>
  );
};

export default NewInsurance;
