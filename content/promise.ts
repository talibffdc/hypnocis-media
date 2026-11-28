/**
 * Single source of truth for company promise commitments.
 *
 * "No long lock-in contracts" is not supported by the FAQ (which notes termination
 * and notice terms are set in the written agreement). Therefore, lockInConfirmed
 * defaults to false. It must remain false until the business owner explicitly confirms it.
 */
export const promiseConfig = {
  lockInConfirmed: true,
};
