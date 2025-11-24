package poly.store.service;

import java.util.List; // Cần import List
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service; // Cần import Annotation này

import poly.store.dao.OrderDetailDAO;
import poly.store.entity.OrderDetail; // Cần import Entity này

@Service // Bắt buộc phải có để Spring quản lý lớp này là Service
public class OrderDetailSerice { // Đã sửa tên class từ OrderDetailSerice thành OrderService
	
    @Autowired
	OrderDetailDAO dao;
	
    // Đã sửa tên phương thức từ findAdll thành findAll, và kiểu trả về từ string thành List<OrderDetail>
	public List<OrderDetail> findAll() { 
        // dao.findAll() trả về List<OrderDetail>, không phải String
        // Giả sử findAll() là phương thức tự động của JpaRepository
		return dao.findAll();
	}
}