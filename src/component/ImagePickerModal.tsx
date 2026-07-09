import React from 'react';
import { View,Modal, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import  from 'react-native-modal';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { moderateScale } from './Metrics';

export default function ImagePickerModal({ isVisible, setVisible, onImageSelected }) {
  const openPicker = (type) => {
    const options = {
      mediaType: 'photo',
      quality: 1,
      saveToPhotos: true,
    };

    const callback = (res) => {
      if (!res.didCancel && !res.errorCode && res.assets?.length > 0) {
        onImageSelected(res.assets[0]);
      }
      setVisible(false);
    };

    type === 'camera'
      ? launchCamera(options, callback)
      : launchImageLibrary(options, callback);
  };
  console.log(isVisible)
  return (
    <Modal visible={isVisible}  animationType='none' statusBarTranslucent navigationBarTranslucent backdropColor={'transparent'}  onDismiss={() => setVisible(false)} >
        <View style={styles.modal}>
      <View style={styles.modalContent}>
        <Text style={styles.title}>Choose Image</Text>

        <TouchableOpacity style={styles.option} onPress={() => openPicker('camera')}>
          <Ionicons name="camera-outline" size={24} color="#FF6D03" />
          <Text style={styles.optionText}>Take Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={() => openPicker('gallery')}>
          <Ionicons name="image-outline" size={24} color="#FF6D03" />
          <Text style={styles.optionText}>Choose from Gallery</Text>
        </TouchableOpacity>
      </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    // alignItems:'center',
    flex:1,
    margin: 0,
    // backgroundColor: 'rgba(26, 26, 26, 0.5)',
  },
  modalContent: {
    backgroundColor: 'rgba(26, 26, 26, 1)',
    padding: moderateScale(20),
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
  },
  title: {
    fontSize: moderateScale(18),
    fontFamily: 'Montserrat-Medium',
    color: '#fff',
    marginBottom: moderateScale(15),
    textAlign: 'center',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: moderateScale(12),
  },
  optionText: {
    marginLeft: moderateScale(10),
    color: '#fff',
    fontSize: moderateScale(16),
    fontFamily:'PlusJakartaSans-Regular',

  },
});
