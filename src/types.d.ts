export interface Careplan {
  planName?: string;
  stage?: string;
  visits?: Number;
  frequency?: {
    fiveperweek: Number;
    fourperweek: Number;
    threeperweek: Number;
    twoperweek: Number;
    oneperweek: Number;
    everyperweek: Number;
  };
  adjustments?: {
    code: Number;
    qty: Number;
  };
  exams?: {
    code: Number;
    qty: Number;
  };
  xrays?: {
    code: Number;
    qty: Number;
  };
  therapies?: {
    code: Number;
    qty: Number;
  };
  addon?: {
    name: string;
    qty: Number;
  };
  isTemplate?: {
    type: Boolean;
    select: false;
  };
}

export interface Insurance {
  company?: string;
  effective_date?: Date;
  expiration_date?: Date;
  individual_deductable?: Number;
  individual_deductable_Met?: Number;
  family_deductable?: Number;
  family_deductable_Met?: Number;
  start_meeting_deductable?: Boolean;
  visits_allowed?: Number;
  visits_used?: Number;
  allowed_percentage?: Number;
  amount_max_per_visit?: Number;
  visit_co_pay?: Number;
  exam_co_pay?: Number;
  co_insurance?: string;
  x_ray_coverage?: Boolean;
  x_ray_percent_coverage?: Number;
  x_rays_subject_to_deductable?: Boolean;
}

export interface User {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  password?: string;
  // permissions ["insurance-tab", "build-care-plan", "fee-schedules", "patient", "team-member"]
  permissions?: string[];
  currentCarePlan?: Careplan;
  previousCarePlans?: Careplan[];
  primaryInsurence?: Insurance;
  secondaryInsurence?: Insurance;
  dob?: Date;
  permissions?: [string];
  role?: string;
}

export interface FeeSchedule {
  scheduleName?: string;
  code?: string;
  description?: string;
  category?: string;
  discount?: Number;
  caseType?: string;
  amount?: Number;
  salesTax?: Boolean;
  disallow?: Boolean;
}
