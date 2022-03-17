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
    console.log(e);
  };

  const handleBenefitsDate = (e: any) => {
    console.log(e);
  };
  const updateInsurance = () => {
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
              <input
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
              <input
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
              <input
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
              <input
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
              <input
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
              <input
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
              <input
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
                <option value="Yes">Yes</option>
                <option value="No">No</option>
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
                defaultValue={insurance?.benefitsBase?.type}
                id="optionsForBenefits"
              >
                <option value="Benefit">Benefit Year</option>
                <option value="Calendar">Calendar Year</option>
                {insurance?.benefitsBase?.type === "Benefit" && (
                  <Input
                    onChange={handleBenefitsDate}
                    placeholder={insurance.benefitsBase.date.toDateString()}
                    type="date"
                  />
                )}
              </select>
            </td>
          </tr>
          <tr>
            <td>Number of Visits allowed</td>
            <td>
              <input type="number" name="allowedVisits" id="allowedVisits" />
            </td>
          </tr>
          <tr>
            <td>Number of Visits used</td>
            <td>
              <input type="number" name="usedVisits" id="usedVisits" />
            </td>
          </tr>
          <tr>
            <td>Allowed Percentage</td>
            <td>
              <input
                type="number"
                name="allowedpercentage"
                id="allowedpercentage"
              />
            </td>
          </tr>
          <tr>
            <td>Amount Max per visit</td>
            <td>
              <input type="number" name="maxPerVisit" id="maxPerVisit" />
            </td>
          </tr>
          <tr>
            <td>Visit Co Pay</td>
            <td>
              <input type="number" name="visitCoPay" id="visitCoPay" />
            </td>
          </tr>
          <tr>
            <td>Exam Co Pay</td>
            <td>
              <input type="number" name="examCoPay" id="examCoPay" />
            </td>
          </tr>
          <tr>
            <td>Co - Insurance</td>
            <td>
              <input type="text" name="coInsurance" id="coInsurance" />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="xrayCoverage">X-ray coverage</label>
            </td>
            <td>
              <select name="x_ray_Coverage" id="xrayCoverage">
                <option value="yes">Yes</option>
                <option value="no">No</option>
                <option value="notApplicable">Not Applicable</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>X-ray Percent coverage</td>
            <td>
              <input type="number" name="xrayPercentage" id="xrayPercentage" />
            </td>
          </tr>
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
