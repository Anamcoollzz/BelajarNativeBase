import { extendTheme } from 'native-base';        
import components from './Components';
import { config, fonts } from './Fonts';
import colors from '../Colors';
import configs from './Configs';

// customize theme. more: https://docs.nativebase.io/customizing-theme
const theme = extendTheme({
    components: components,
    fontConfig: config,
    fonts: fonts,
    colors: colors,
    config: configs,
});

export default theme;