app.controller("category-ctrl", function($scope, $http){

    // =====================
    // INITIALIZE
    // =====================
    $scope.initialize = function(){
        // Load categories
        $http.get("/rest/categories").then(resp => {
            $scope.categories = resp.data;
        }).catch(error => {
            console.log("Lỗi load categories", error);
        });

        $scope.reset();
    }

    // =====================
    // RESET FORM
    // =====================
    $scope.reset = function(){
        $scope.form = {
            name: "",
            image: "cloud-upload.jpg",
            createdAt: null,
            updatedAt: null
        };
    }

    // =====================
    // EDIT CATEGORY
    // =====================
    $scope.edit = function(item){
        $scope.form = angular.copy(item);
       
        $(".nav-tabs a:eq(0)").tab("show");
    }

    // =====================
    // CREATE CATEGORY
    // =====================
	// =====================
	// CREATE CATEGORY (ID String)
	// =====================
	$scope.create = function(){
	    var item = angular.copy($scope.form);

	    // Nếu chưa có ID, tự gán ID String
		if(!item.id || item.id.trim() === ""){
		    let ts = new Date().getTime().toString().slice(-4); // 4 chữ số cuối
		    let rand = Math.floor(Math.random() * 100);        // 2 chữ số random
		    item.id = "CAT" + ts + rand;
		}


	    $http.post(`/rest/categories`, item).then(resp => {
	        $scope.categories.push(resp.data);
	        $scope.reset();
	        alert("Thêm mới danh mục thành công!");
			$(".nav-tabs a:eq(1)").tab("show");
	    }).catch(error => {
	        alert("Lỗi khi thêm danh mục!");
	        console.log("Error", error);
	    });
	}


    // =====================
    // UPDATE CATEGORY
    // =====================
	$scope.update = function(){
	    var item = angular.copy($scope.form);
	    $http.put(`/rest/categories/${item.id}`, item).then(resp => {
	        var index = $scope.categories.findIndex(c => c.id == item.id);
	        $scope.categories[index] = resp.data;
	        alert("Cập nhật danh mục thành công!");
			$(".nav-tabs a:eq(1)").tab("show");
	    }).catch(error => {
	        alert("Lỗi cập nhật danh mục!");
	        console.log("Error", error);
	    });
	}

    // =====================
    // DELETE CATEGORY
    // =====================
	$scope.delete = function(item){
	    if(confirm("Bạn có chắc muốn xóa danh mục này?")){
	        $http.delete(`/rest/categories/${item.id}`).then(resp => {
	            var index = $scope.categories.findIndex(c => c.id == item.id);
	            $scope.categories.splice(index, 1);
	            $scope.reset();
	            alert("Xóa danh mục thành công!");
	        }).catch(error => {
	            alert("Lỗi xóa danh mục!");
	            console.log("Error", error);
	        });
	    }
	}

  
    // =====================
    // PAGER
    // =====================
    $scope.pager = {
        page: 0,
        size: 10,
        get items(){
            if (!$scope.categories) return [];
            var start = this.page * this.size;
            return $scope.categories.slice(start, start + this.size);
        },
        get count(){
            if (!$scope.categories) return 0;
            return Math.ceil(1.0 * $scope.categories.length / this.size);
        },
        first(){ this.page = 0; },
        last(){ this.page = this.count - 1; },
        next(){ if(this.page < this.count-1) this.page++; },
        prev(){ if(this.page > 0) this.page--; }
    }

    $scope.initialize();
});
