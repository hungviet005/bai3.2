import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DATA = [
   {
    id: '1',
    title: 'Bước 1:Xác định nhu cầu khách hàng',
    content: 'Vũ Văn Hoàng sắp đến hạn lúc 01/08/2020 9:00',
    time: '20/08/2020, 06:00',
    type: 'check',
  },
  {
    id: '2',
    title: 'Bạn có khách hàng mới!',
    content: 'Chúc mừng bạn, bạn có khách hàng mới. Hãy mau chóng liên lạc ngay.',
    time: '20/08/2020, 06:00',
    type: 'user',
  },
  {
    id: '3',
    title: 'Khách hàng được chia sẻ bị trùng',
    content:
      'Rất tiếc, khách hàng được chia sẻ đã tồn tại trên hệ thống. Vui lòng chia sẻ khách hàng.',
    time: '20/08/2020, 06:00',
    type: 'user',
  },
  {
    id: '4',
    title: 'Khách hàng được thêm bị trùng',
    content:
      'Rất tiếc, khách hàng được thêm đã tồn tại trên hệ thống. Vui lòng thêm khách hàng.',
    time: '20/08/2020, 06:00',
    type: 'user',
  },
  {
    id: '5',
    title: 'Công việc sắp đến hạn trong hôm nay',
    content:
      'Bạn có 17 công việc sắp đến hạn trong hôm nay.',
    time: '20/08/2020, 06:00',
    type: 'check',
  },
  {
    id: '6',
    title: 'Công việc đã quá hạn',
    content:
      'Bạn có 17 công việc đã quá hạn. Hãy kiểm tra và lên kế hoạch hoàn thành công việc.',
    time: '20/08/2020, 06:00',
    type: 'check',
  }
];
const renderItem = ({ item }) => (
  <View style={styles.item}>
    <View
      style={[
        styles.icon,
        item.type === 'check'
          ? styles.iconCheck
          : styles.iconUser,
      ]}
    >
      <Text style={styles.iconText}>
        {item.type === 'check' ? '✓' : '👤'}
      </Text>
    </View>

    <View style={styles.textBox}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.content}>{item.content}</Text>
      <Text style={styles.time}>{item.time}</Text>
    </View>
  </View>
);
export default function App() {
  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.header}>Thông báo</Text>

      {/* FLATLIST */}
      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 80 }}
      />
   {/* THANH DƯỚI */}
<View style={styles.tabBar}>
  <View style={styles.tabItem}>
    <Ionicons name="home-outline" size={22} color="#999" />
    <Text style={styles.tabText}>Trang chủ</Text>
  </View>

  <View style={styles.tabItem}>
    <Ionicons name="compass-outline" size={22} color="#999" />
    <Text style={styles.tabText}>Khám phá</Text>
  </View>

  {/* DẤU + Ở GIỮA */}
  <View style={styles.tabItem}>
    <View style={styles.plus}>
      <Ionicons name="add" size={26} color="#fff" />
    </View>
  </View>

  <View style={styles.tabItem}>
    <Ionicons name="notifications" size={22} color="#2563eb" />
    <Text style={styles.tabTextActive}>Thông báo</Text>
  </View>

  <View style={styles.tabItem}>
    <Ionicons name="person-outline" size={22} color="#999" />
    <Text style={styles.tabText}>Tài khoản</Text>
  </View>
</View>

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f8',
    paddingTop: 40,
  },
  header: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    marginHorizontal: 10,
    marginVertical: 6,
    borderRadius: 10,
  },
  icon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  iconCheck: {
    backgroundColor: '#2563eb',
  },
  iconUser: {
    backgroundColor: '#60a5fa',
  },
  iconText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  textBox: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    fontSize: 13,
    color: '#555',
    marginVertical: 2,
  },
  time: {
    fontSize: 11,
    color: '#999',
  },
  tabBar: {
  flexDirection: 'row',
  height: 60,
  backgroundColor: '#fff',
  borderTopWidth: 1,
  borderTopColor: '#ddd',
},
tabItem: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
},
tabText: {
  fontSize: 12,
  color: '#999',
},
tabTextActive: {
  fontSize: 12,
  color: '#2563eb',
  fontWeight: '600',
},
plus: {
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: '#2563eb',
  justifyContent: 'center',
  alignItems: 'center',
},

});
