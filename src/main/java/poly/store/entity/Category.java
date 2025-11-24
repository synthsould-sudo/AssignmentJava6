package poly.store.entity;

import java.io.Serializable;
import java.util.Date;
import java.util.List;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.OneToMany;
import javax.persistence.PrePersist;
import javax.persistence.PreUpdate;
import javax.persistence.Table;

import com.fasterxml.jackson.annotation.JsonIgnore;

import lombok.Data;

@SuppressWarnings("serial")
@Data
@Entity
@Table(name = "Categories")
public class Category implements Serializable {

	@Id

	String id;

	String name;

	Date createdAt;
	Date updatedAt;

	@JsonIgnore
	@OneToMany(mappedBy = "category")
	List<Product> products;

	// Khi tạo mới
	@PrePersist
	public void preCreate() {
		Date now = new Date();
		createdAt = now;
		updatedAt = now;
	}

	// Khi update
	@PreUpdate
	public void preUpdate() {
		updatedAt = new Date();
	}
}
