import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Định nghĩa kiểu dữ liệu cho props của component
type TodoItemProps = {
  item: {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
  }
};

const TodoItem: React.FC<TodoItemProps> = ({ item }) => {
  return (
    <View style={styles.card}>
      {/* Dùng một Text component riêng cho mỗi cặp key-value */}
      <Text style={styles.text}>User id: {item.userId}</Text>
      <Text style={styles.text}>Id: {item.id}</Text>
      <Text style={styles.text}>Title: {item.title}</Text>
      <Text style={styles.text}>Completed: {String(item.completed)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '70%', 
    alignSelf: 'center', 
    alignItems: 'center', 
    backgroundColor: 'rgba(220, 170, 107, 1)',
    padding: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#000000',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  text: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 4,
    textAlign: 'center', 
  },
});

export default TodoItem;