// styling components
// components: {
//     NATIVE_BASE_COMPONENTS: {
//         baseStyle: {},
//         defaultProps: {},
//         variants: {},
//         sizes: {},
//     }
// } 

const components = {
    Input: {
        baseStyle: (props) => {
            return {
                color: 'black'
            }
        },
        defaultProps: {
            selectionColor: "primary.400",
            size: 'md'
        }
    },
    Button: {
        defaultProps: {
            android_ripple: {
                color: 'white',
                radius: 10
            }
        }
    },
    Divider: {
        defaultProps: {
            thickness: 0.5,
            bg: "trueGray.400"
        }
    }
};

export default components;