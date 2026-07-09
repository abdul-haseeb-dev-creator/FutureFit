import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const actualDimensions =  {
    height:  (height<width) ? width : height,
    width: (width>height) ? height : width
  };

const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

const horizontalScale = (size) => (actualDimensions.width / guidelineBaseWidth) * size;
const verticalScale = (size) => (actualDimensions.height / guidelineBaseHeight) * size;
const moderateScale = (size, factor = 0.5) => size + (horizontalScale(size) - size) * factor;

export { horizontalScale, verticalScale, moderateScale };