/*
 *---------------------------------------------------------------------------------
 * 封装local Storage
 * --------------------------------------------------------------------------------
 * */
//封装local Storage
;(function(win,undefined){
	var ls = win.localStorage;
	//这里将localStorage进行封装
	//扩展了get，set等方法
	var lsSignal = {
		get: function (key) {
			return ls.getItem(key);
		},
		set: function (key, val) {
			var set = function (key, val) {
				if (typeof val !== 'string') {
					val = JSON.stringify(val);
				}
				ls.setItem(key, val);
			};
			if (typeof key === 'object') {
				for (var i in key) {
					set(i, key[i]);
				}
			}
			else {
				set(key, val);
			}
			return lsSignal;
		},
		remove: function (key) {
			ls.removeItem(key);
			return lsSignal;
		},
		clear: function () {
			ls.clear();
			return lsSignal;
		}
	};

	//
	function $ls(key){
		var curr = lsSignal.get(key),
			obj = {},
			_proto_;

		if(curr){
			try{
				obj = JSON.parse(curr);
			}catch(e){}
		}

		_proto_ = {
			get:function(subKey){
				if(subKey){
					return obj[subKey];
				}else{
					return obj;
				}

			},
			set:function(subKey,val){
				obj[subKey] = val;
				lsSignal.set(key,obj);
				return _proto_;
			},
			remove:function(subKey){
				delete obj[subKey];
				lsSignal.set(key,obj);
				return _proto_;
			}
		}
		return _proto_;
	}

	win.$ls = $ls;
	win.$lsSignal = lsSignal;
})(this);


/* 使用方法
var cart = ShoppingCart(_cart_);

//添加，更新
cart.add('3',{price:3.12,num:5});

//获取
cart.get(4);  ID为空为获取全部

//删除购物车中商品
cart.remove(5); 

//清空购物车
cart.clear();

*/
//购物车的深入封装
function ShoppingCart(key){
	if (!(this instanceof ShoppingCart)) {
		return new ShoppingCart(key);
	}
	this.init(key);
}

ShoppingCart.prototype = {
	init:function(key){
		this.shoppingCartInfo = $ls(key);
//                console.log(this.shoppingCartInfo.get())
		this.key = key;
//		this.merge(key);
		this._getTotal();
	},
        //同步到服务器start
        mergeToServer:function(callback){
            var $this = this;
            var cur_cart = $this.get();
            $.ajax({url: '/interface/userCart/merge',type: "post", dataType:'json' ,data:{"cart_list":cur_cart},success:function(res){
               if(res.status == 1){
                   var data = res.data;
                   for(i in data){
                         $this.remove(data[i].commodity_id);
                         $this.add(data[i].commodity_id, {"id":data[i].commodity_id,"price":data[i].unit_price,"num":parseInt(data[i].amount)});
                   }
               }
	            callback();
            }});
        },
        deleteToServer:function(jsondata){
            var $this = this;
            $.ajax({url: '/interface/userCart/delete', dataType:'json',data:{"cartDelete":jsondata},success:function(res){
                if(res.status == 1){
                    return true;
                }else{
                    return false;
               }
            }});
        },
        emptyToServer:function(token){
            var $this = this;
            $.ajax({url: '/interface/userCart/empty', dataType:'json',data:{},success:function(res){
                if(res.status == 1){
                    return true;
                }else{
                    return false;
               }
            }});
        },
        updateToServer:function(jsondata){
            var $this = this;
            $.ajax({url: '/interface/userCart/update', dataType:'json',data:{"cartUpdate":jsondata},success:function(res){
                if(res.status == 1){
                    return true;
                }else{
                    return false;
               }
            }});
        },
        cartToServer:function(callback){
            var $this = this;
            var cur_cart = $this.get();
            $.ajax({url: '/interface/userCart/cart', dataType:'json' , type: 'post',data:{"cart_list":cur_cart},success:function(res){
                if(res.status == 1){
                   var data = res.data;
                   for(i in data){
                         $this.remove(data[i].commodity_id);
                         $this.add(data[i].commodity_id, {"id":data[i].commodity_id,"price":data[i].unit_price,"num":parseInt(data[i].amount)});
                   }
                   callback();
                }
            }});
        },
        //购物车商品邮编大区匹配
        cartToZipcode:function(zipcode,callback){
            var $this = this;
            var cur_cart = $this.get();
            if(!zipcode){
                return false;
            }
            for(s in cur_cart){
                $this.remove(cur_cart[s].id);
            }
            $.ajax({url: '/interface/userCart/cartToZipcode202103', dataType:'json' , type: 'post',data:{"zipcode":zipcode},success:function(res){
                if(res.status == 1){
                    $lsSignal.remove('_cart_');
                    $this.init('_cart_');//如果没有这个会有bug
//                    console.log($this.get())
                    var data = res.data;
                    for(i in data){
//                        $this.remove(data[i].commodity_id);
                        $this.add(data[i].commodity_id, {"id":data[i].commodity_id,"price":data[i].unit_price,"num":parseInt(data[i].amount)});
                    }
//                    var ls2 = $ls("_cart_").get();
//                    console.log(ls2);
//                    var cur_cart1 = $this.get();
//                    console.log(cur_cart1);
                   callback();
                }
            }});
        },
        getToServer:function(callback){
            var $this = this;
            var cur_cart = $this.get();
            for(s in cur_cart){
                $this.remove(cur_cart[s].id);
            }
            $.ajax({url:'/interface/userCart/get',dataType:'json',success:function(res){
                if(res.status == 1){
                    var data = res.data;
                    for(var i in data){
                        $this.add(data[i].commodity_id, {"id":data[i].commodity_id,"price":data[i].unit_price,"num":parseInt(data[i].amount)});
                    }
                    var num = $this.num;
                    callback(num);
               }
            }});
        },
        
        addToServer:function(jsondata){
            var $this = this;
            $.ajax({url: '/interface/userCart/add', dataType:'json',data:{"cartAdd":jsondata},success:function(res){
                if(res.status == 1){
                    return true;
                }else{
                    return false;
               }
            }});
        },
        //同步到服务器end
	/**
	* 合并购物车
	*/
	merge:function(key){
		if(/^_/.test(key)){
			return;
		}
		var anonKey = key.substr(key.indexOf('_')),
			data = this.shoppingCartInfo.get(),
			anonData = $ls(anonKey).get();//获得匿名购物车
			//如果本来就是匿名就不能合并购物车

		if(anonData){
			for(var i in anonData){
				this.add(i,anonData[i]);
			}
			$ls(anonKey).clear();
		}
		
	},
	get:function(subKey){
		return this.shoppingCartInfo.get(subKey);
	},
	add:function(subKey,param){
		if(param.price==undefined){
			alert(param.id);
			return false;
		}
		var data = this.shoppingCartInfo.get();
		//存在相同的key则做增加，暂时不考虑复杂业务比如商品信息变更
		if(data[subKey]){
			param.num += parseInt(data[subKey].num);
		}
		this.shoppingCartInfo.set(subKey,param);
		this._getTotal();
		return this;
	},
	update:function(subKey,num){
		var data = this.shoppingCartInfo.get(subKey);
		this.shoppingCartInfo.remove(subKey);
		data.num = num;
		this.shoppingCartInfo.set(subKey,data)
		return this;
	},
	remove:function(subKey){
		this.shoppingCartInfo.remove(subKey);
		this._getTotal();
		return this;
	},
	checkNum:function(subKey){
		var data = this.shoppingCartInfo.get();
		if(data[subKey]){
			return data[subKey].num;
		}else{
			return 0;
		}
	},
	totalPrice:function(){
		//this._getTotal();
		return this.total;
	},
	_getTotal:function(){
		var total = 0,
			num = 0,
			length = 0,
			data = this.shoppingCartInfo.get();
		for(var i in data){
			total += parseFloat(parseInt(data[i].num,10) * parseFloat(data[i].price));
			length++;
			num += parseInt(data[i].num,10);
		}
		this.total = total.toFixed(2);
		this.length = length;
		this.num = num;
	}
}


