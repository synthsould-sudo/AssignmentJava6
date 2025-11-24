package poly.store.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import poly.store.entity.Order;

public interface OrderDAO extends JpaRepository<Order, Long>{
    
    @Query("SELECT o FROM Order o WHERE o.account.username=?1")
    List<Order> findByUsername(String username);


    @Query("SELECT o FROM Order o "
         + "LEFT JOIN FETCH o.orderDetails d "
         + "LEFT JOIN FETCH d.product "
         + "WHERE o.id = :id")
    Order findByIdWithDetails(@Param("id") Long id);

 
}