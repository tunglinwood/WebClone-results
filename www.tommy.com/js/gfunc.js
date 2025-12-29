var GMO_Multipayment_callback = function(res){
	vue.$emit('gmo_multipayment_callback',res);
};
window.GMO_Multipayment_callback = GMO_Multipayment_callback;


