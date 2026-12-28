// The keys are the ones the backend expects.
export const VOUCHER_TYPES = {
  percentage: "Percentage",
  fixed_amount: "Fixed amount",
} as const;

export const PERCENTAGE_MAX = 100;

// Database column limits
export const CODE_MAX_LENGTH = 50;
export const NAME_MAX_LENGTH = 255;
export const AMOUNT_MAX = 9_999_999_999;
export const USES_MAX = 2_147_483_647;
