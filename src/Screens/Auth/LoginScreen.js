import React, {Component} from 'react';
import {ImageBackground, Pressable, TextInput} from 'react-native';
import {
  Box,
  Heading,
  Input,
  Button,
  Text,
  Divider,
  Icon,
  Toast,
} from 'native-base';
// import VectorIcon from 'react-native-vector-icons/MaterialCommunityIcons';
// import images from '../../Utilities/Images';

class LoginScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      password: '',
      // email: 'testingsales@ljmfood.com',
      // password: 'testingsales',
      isPasswordHidden: true,
    };
  }

  render() {
    // const {navigation, login, showErrors, resetRequestData} = this.props;
    const {email, password, isPasswordHidden} = this.state;

    function _login() {
      // if (!email) {
      //   showErrors('Masukkan email anda terlebih dahulu', 'warning');
      // } else if (!password) {
      //   showErrors('Masukkan password anda terlebih dahulu', 'warning');
      // } else {
      //   const params = {
      //     emailLogin: email,
      //     passwordLogin: password,
      //   };
      //   login(params);
      // }
    }

    return (
      <Box flex={1}>
        <ImageBackground
          // source={images.bg_login}
          resizeMode="cover"
          style={{flex: 1}}>
          <Box flex={1} justifyContent="flex-end">
            <Heading
              ml={5}
              mb={10}
              fontWeight={600}
              fontStyle="normal"
              size="2xl">
              Masuk
            </Heading>
            <Box w="100%" p={5} bg="white" roundedTop="lg">
              {/* <KeyboardAvoidingView behavior="height" enabled> */}
              <Input
                variant="underlined"
                placeholder="Email"
                autoCapitalize="none"
                keyboardType="email-address"
                _focus={{borderBottomColor: '#465be2'}}
                onChangeText={text => this.setState({email: text})}
                value={email}
                // InputLeftElement={
                //   <Icon
                //     as={<VectorIcon name="email-outline" />}
                //     size="sm"
                //     _dark={{color: 'black'}}
                //   />
                // }
              />
              <Input
                variant="underlined"
                placeholder="Kata Sandi"
                style={{color: 'black'}}
                type={isPasswordHidden ? 'password' : 'text'}
                mt="5"
                _focus={{borderBottomColor: '#465be2'}}
                onChangeText={text => this.setState({password: text})}
                value={password}
                // InputLeftElement={
                //   <Icon
                //     as={<VectorIcon name="lock-outline" />}
                //     size="sm"
                //     _dark={{color: 'black'}}
                //   />
                // }
                InputRightElement={
                  <Pressable
                    onPress={() =>
                      this.setState({isPasswordHidden: !isPasswordHidden})
                    }>
                    <Icon
                      // as={
                      //   <VectorIcon
                      //     name={
                      //       isPasswordHidden ? 'eye-off-outline' : 'eye-outline'
                      //     }
                      //   />
                      // }
                      size="sm"
                      color={isPasswordHidden ? 'black' : 'primary.400'}
                      mr={1}
                    />
                  </Pressable>
                }
              />
              <Pressable
                alignItems="flex-end"
                alignSelf="flex-end"
                style={{marginTop: 5, width: null}}
                onPress={() => navigation.navigate('ForgotPassword')}>
                <Text color="primary.400" fontWeight={400}>
                  Lupa Kata Sandi?
                </Text>
              </Pressable>
              <Button onPress={() => _login()} mt="5">
                <Text>Masuk</Text>
              </Button>
              {/* </KeyboardAvoidingView> */}
              <Divider my={5} />
              <Button
                onPress={() => {
                  navigation.navigate('Register');
                  resetRequestData();
                }}
                variant="outline"
                colorScheme="muted">
                <Text style={{color: '#000000'}}>Mendaftar</Text>
              </Button>
            </Box>
          </Box>
        </ImageBackground>
      </Box>
    );
  }
}

export default LoginScreen;
