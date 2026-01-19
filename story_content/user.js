window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  var player = GetPlayer();
var newVar = player.GetVar("dien1");
newVar = newVar.replace(/d/g,'đ');
newVar = newVar.replace(/D/g,'Đ');
newVar = newVar.toUpperCase();
player.SetVar("dien1", newVar);
}

window.Script2 = function()
{
  var player = GetPlayer();
var newVar = player.GetVar("dien2");
newVar = newVar.replace(/d/g,'đ');
newVar = newVar.replace(/D/g,'Đ');
newVar = newVar.toUpperCase();
player.SetVar("dien2", newVar);
}

window.Script3 = function()
{
  var player = GetPlayer();
var newVar = player.GetVar("dien3");
newVar = newVar.replace(/d/g,'đ');
newVar = newVar.replace(/D/g,'Đ');
newVar = newVar.toUpperCase();
player.SetVar("dien3", newVar);
}

window.Script4 = function()
{
  var player = GetPlayer();

for (var i = 1; i <= 99; i++) {
    var inp = "dien" + i;          // Tạo tên biến động
    var ans = player.GetVar(inp);             
    var check = false;
    
    ans = ans.trim();
    ans = ans.replace(/\s+/g, ' ');
    player.SetVar(inp, ans);                  

    if (/[a-zA-Z]/.test(ans) || isNaN(parseFloat(ans.replace(/,/g, '.')))) {
        check = true;
    } else {
        var result = parseFloat(ans.replace(/\s+/g, '').replace(/,/g, '.'));
        
        function addSpaceSeparators(number) {
            var parts = number.toString().split('.');
            parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
            return parts.join('.');
        }
        
        var formattedResult = addSpaceSeparators(result);
        var Result1 = formattedResult.replace(/\./g, ','); // Thay dấu . thành ,
        player.SetVar(inp, Result1);             
    }
}

}

window.Script5 = function()
{
  var player = GetPlayer();

for (var i = 1; i <= 99; i++) {
    var inp = "dien" + i;          // Tạo tên biến động
    var ans = player.GetVar(inp);             
    var check = false;
    
    ans = ans.trim();
    ans = ans.replace(/\s+/g, ' ');
    player.SetVar(inp, ans);                  

    if (/[a-zA-Z]/.test(ans) || isNaN(parseFloat(ans.replace(/,/g, '.')))) {
        check = true;
    } else {
        var result = parseFloat(ans.replace(/\s+/g, '').replace(/,/g, '.'));
        
        function addSpaceSeparators(number) {
            var parts = number.toString().split('.');
            parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
            return parts.join('.');
        }
        
        var formattedResult = addSpaceSeparators(result);
        var Result1 = formattedResult.replace(/\./g, ','); // Thay dấu . thành ,
        player.SetVar(inp, Result1);             
    }
}

}

};
