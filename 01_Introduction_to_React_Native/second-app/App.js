import { useState } from 'react'
import { Text, View, Image, Button } from 'react-native';
import { Video } from 'react-native-video'

export default function App() {
  const [count, setCount] = useState(1);
  const [show, setShow] = useState(true);

  const onPressHandler = (state) =>  {
    // alert('Button was just pressed. Check console');
    setShow(state => !state)
    console.log(count)
    setCount(oldCount => oldCount + 1);
  }

  return (
    <View  style={{ flex: 1, backgroundColor: '#000' }}>
      <View>
        <Text style={{color: 'white', fontSize: 28, textAlign: 'center', marginTop: 200, marginBottom: 20}}> Welcome! You can press the button to show an image. </Text>
      </View>
      <View>
          <Button
            style={{marginTop:20, marginBottom: 20}}
            title={show ? 'Hide' : 'Show'}
            onPress={() => onPressHandler(show)}
          />
        </View>
      <View>
        {show && <Image
            source={{
              uri: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f864c114439933.56283f7a9208e.jpg'
            }}
            style={{width: 400,
              height: 400, 
              alignSelf: 'center'}}
        />}
      </View>
    </View>
  );
}