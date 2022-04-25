import { CloneCarePlan } from "./CloneCarePlan";
import { EditCarePlan } from "./EditCarePlan";
type Props = {
  item: any;
};
export const CareItem = ({ item }: Props) => {
  return (
    <>
      <div className="care_item">
        <div>
          <EditCarePlan item={item} />
          <CloneCarePlan item={item} />
        </div>
        <div>{item.planName}</div>
        <div>{item.stageOfCare}</div>
      </div>
    </>
  );
};
