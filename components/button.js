import { Button as NBButton, Text } from "native-base";

// Functional Component with props
function Button(props) {
    return (
        <NBButton
            backgroundColor="#dddddd"
            p={15}
            borderRadius={30}
            onPress={props.onPress}
            _pressed={{
                backgroundColor: "#cccccc"
            }}
        >
            <Text
                fontSize={16}
                textTransform="uppercase"
                fontWeight="bold"
                color="black"
            >
                {props.text}
            </Text>
        </NBButton>
    );
}

export default Button;