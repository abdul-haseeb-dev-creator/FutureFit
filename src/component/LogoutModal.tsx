import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import { moderateScale } from './Metrics';

const LogoutModal = ({ visible, onConfirm, onCancel }) => {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Are you sure you want to logout?</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.noBtn} onPress={onCancel}>
              <Text style={styles.noText}>No</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.yesBtn} onPress={onConfirm}>
              <Text style={styles.yesText}>Yes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default LogoutModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#1c1c1c',
    borderRadius: moderateScale(10),
    padding: moderateScale(25),
    width: '80%',
    alignItems: 'center',
  },
  title: {
    fontSize: moderateScale(16),
    color: '#fff',
    textAlign: 'center',
    marginBottom: moderateScale(20),
    fontFamily:'PlusJakartaSans-Regular',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: moderateScale(10),
  },
  noBtn: {
    backgroundColor: '#444',
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(20),
    borderRadius: moderateScale(6),
  },
  yesBtn: {
    backgroundColor: '#FF6D03',
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(20),
    borderRadius: moderateScale(6),
  },
  noText: {
    color: '#fff',
    fontFamily:'PlusJakartaSans-Medium',
    fontSize: moderateScale(14),
  },
  yesText: {
    color: '#fff',
    fontFamily:'PlusJakartaSans-Medium',
    fontSize: moderateScale(14),
  },
});
