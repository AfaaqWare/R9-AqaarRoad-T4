export type ListingPurpose = "Sale" | "Rent";
export type RentPaymentPeriod = "Daily" | "Monthly" | "Yearly";
export type MeasurementUnit = "SquareMeter" | "SquareFoot";

export interface PropertyTypeDto {
  id: string;
  name: string;
  description: string | null;
  isResidential: boolean;
}
