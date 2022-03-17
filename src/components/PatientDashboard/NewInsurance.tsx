import React, { useState } from "react";

const NewInsurance = () => {
  const [values, setValues] = useState({});
  const handleChanges = (e: any) => {
    const updatedValue = { ...values, [e.target.name]: [e.target.value] };
    setValues(updatedValue);
  };
  const handleInsurance = (e: any) => {
    console.log(values);
    e.preventDefault();
  };
  return (
    <form onSubmit={handleInsurance}>
      <table>
        <tbody>
          <tr>
            <td>
              <label htmlFor="companyName">Insurance Company</label>
            </td>
            <td>
              <input
                type="text"
                name="companyName"
                id="companyName"
                onChange={handleChanges}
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
                name="effectiveDate"
                id="effectiveDate"
                onChange={handleChanges}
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
                name="expirationDate"
                id="expirationDate"
                onChange={handleChanges}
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
                name="individualDeductable"
                id="individualDeductable"
                onChange={handleChanges}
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
                name="individualDeductableMet"
                id="individualDeductableMet"
                onChange={handleChanges}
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
                name="familyDeductable"
                id="familyDeductable"
                onChange={handleChanges}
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
                name="familyDeductableMet"
                id="familyDeductableMet"
                onChange={handleChanges}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="optionsForDeductable">
                Do visits start while meeting the deductable
              </label>
            </td>
            <td>
              <select
                name="optionsForDeductable"
                id="optionsForDeductable"
                onChange={handleChanges}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
                <option value="notApplicable">Not Applicable</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="optionsForBenefits">Benefits based on</label>
            </td>
            <td>
              <select
                name="optionsForBenefits"
                id="optionsForBenefits"
                onChange={handleChanges}
              >
                <option value="benefit">Benefit Year</option>
                <option value="calendar">Calendar Year</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Number of Visits allowed</td>
            <td>
              <input
                type="number"
                name="allowedVisits"
                id="allowedVisits"
                onChange={handleChanges}
              />
            </td>
          </tr>
          <tr>
            <td>Number of Visits used</td>
            <td>
              <input
                type="number"
                name="usedVisits"
                id="usedVisits"
                onChange={handleChanges}
              />
            </td>
          </tr>
          <tr>
            <td>Allowed Percentage</td>
            <td>
              <input
                type="number"
                name="allowedpercentage"
                id="allowedpercentage"
                onChange={handleChanges}
              />
            </td>
          </tr>
          <tr>
            <td>Amount Max per visit</td>
            <td>
              <input
                type="number"
                name="maxPerVisit"
                id="maxPerVisit"
                onChange={handleChanges}
              />
            </td>
          </tr>
          <tr>
            <td>Visit Co Pay</td>
            <td>
              <input
                type="number"
                name="visitCoPay"
                id="visitCoPay"
                onChange={handleChanges}
              />
            </td>
          </tr>
          <tr>
            <td>Exam Co Pay</td>
            <td>
              <input
                type="number"
                name="examCoPay"
                id="examCoPay"
                onChange={handleChanges}
              />
            </td>
          </tr>
          <tr>
            <td>Co - Insurance</td>
            <td>
              <input
                type="text"
                name="coInsurance"
                id="coInsurance"
                onChange={handleChanges}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="xrayCoverage">X-ray coverage</label>
            </td>
            <td>
              <select
                name="x_ray_Coverage"
                id="xrayCoverage"
                onChange={handleChanges}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
                <option value="notApplicable">Not Applicable</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>X-ray Percent coverage</td>
            <td>
              <input
                type="number"
                name="xrayPercentage"
                id="xrayPercentage"
                onChange={handleChanges}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="xrayDeductable">
                X-rays subject to deductable
              </label>
            </td>
            <td>
              <select
                name="xrayDeductable"
                id="xrayDeductable"
                onChange={handleChanges}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </td>
          </tr>
        </tbody>
        <input type="submit" value="Submit" />
      </table>
    </form>
  );
};

export default NewInsurance;
