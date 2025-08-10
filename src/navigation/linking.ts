import { LinkingOptions } from '@react-navigation/native';
import { DEEP_LINK_PREFIXES, SCREEN_NAMES } from '../constants';
import { RootStackParamList } from '../types';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [...DEEP_LINK_PREFIXES],
  config: {
    screens: {
      [SCREEN_NAMES.MERCHANT_LIST]: '',
      [SCREEN_NAMES.MERCHANT_DETAIL]: 'merchant/:merchantId',
      [SCREEN_NAMES.REVIEWS]: 'merchant/:merchantId/reviews',
      [SCREEN_NAMES.ADD_REVIEW]: 'merchant/:merchantId/add-review',
      [SCREEN_NAMES.EDIT_REVIEW]: 'review/:reviewId/edit',
      [SCREEN_NAMES.COUPONS]: 'merchant/:merchantId/coupons',
      [SCREEN_NAMES.ERROR_SCREEN]: 'error',
    },
  },
};
