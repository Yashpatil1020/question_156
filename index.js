var BSTIterator = function(root) {
    this.stack=[];
    this.pushAll(root);
};

BSTIterator.prototype.pushAll=function(root){
    while(root!==null){
        this.stack.push(root);
        root=root.left;
    }
};

BSTIterator.prototype.next = function() {
    let node=this.stack.pop();
    this.pushAll(node.right);
    return node.val;
};

BSTIterator.prototype.hasNext = function() {
    return this.stack.length>0
};
