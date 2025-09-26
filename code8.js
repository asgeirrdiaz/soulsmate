gdjs.IntSofaCode = {};
gdjs.IntSofaCode.localVariables = [];
gdjs.IntSofaCode.GDCoinObjects2_1final = [];

gdjs.IntSofaCode.GDCoin_95952Objects2_1final = [];

gdjs.IntSofaCode.GDCoin_95953Objects2_1final = [];

gdjs.IntSofaCode.GDPillow_95951Objects1_1final = [];

gdjs.IntSofaCode.GDPillow_95952Objects1_1final = [];

gdjs.IntSofaCode.GDPillow_95953Objects1_1final = [];

gdjs.IntSofaCode.GDBackground_9595SofaObjects1= [];
gdjs.IntSofaCode.GDBackground_9595SofaObjects2= [];
gdjs.IntSofaCode.GDBackground_9595SofaObjects3= [];
gdjs.IntSofaCode.GDPillow_95951Objects1= [];
gdjs.IntSofaCode.GDPillow_95951Objects2= [];
gdjs.IntSofaCode.GDPillow_95951Objects3= [];
gdjs.IntSofaCode.GDPillow_95952Objects1= [];
gdjs.IntSofaCode.GDPillow_95952Objects2= [];
gdjs.IntSofaCode.GDPillow_95952Objects3= [];
gdjs.IntSofaCode.GDPillow_95953Objects1= [];
gdjs.IntSofaCode.GDPillow_95953Objects2= [];
gdjs.IntSofaCode.GDPillow_95953Objects3= [];
gdjs.IntSofaCode.GDPluma_9595AzulObjects1= [];
gdjs.IntSofaCode.GDPluma_9595AzulObjects2= [];
gdjs.IntSofaCode.GDPluma_9595AzulObjects3= [];
gdjs.IntSofaCode.GDCoinObjects1= [];
gdjs.IntSofaCode.GDCoinObjects2= [];
gdjs.IntSofaCode.GDCoinObjects3= [];
gdjs.IntSofaCode.GDButtonObjects1= [];
gdjs.IntSofaCode.GDButtonObjects2= [];
gdjs.IntSofaCode.GDButtonObjects3= [];
gdjs.IntSofaCode.GDCoin_95952Objects1= [];
gdjs.IntSofaCode.GDCoin_95952Objects2= [];
gdjs.IntSofaCode.GDCoin_95952Objects3= [];
gdjs.IntSofaCode.GDCoin_95953Objects1= [];
gdjs.IntSofaCode.GDCoin_95953Objects2= [];
gdjs.IntSofaCode.GDCoin_95953Objects3= [];
gdjs.IntSofaCode.GDClipObjects1= [];
gdjs.IntSofaCode.GDClipObjects2= [];
gdjs.IntSofaCode.GDClipObjects3= [];
gdjs.IntSofaCode.GDHair_9595RubberObjects1= [];
gdjs.IntSofaCode.GDHair_9595RubberObjects2= [];
gdjs.IntSofaCode.GDHair_9595RubberObjects3= [];
gdjs.IntSofaCode.GDCursorObjects1= [];
gdjs.IntSofaCode.GDCursorObjects2= [];
gdjs.IntSofaCode.GDCursorObjects3= [];


gdjs.IntSofaCode.asyncCallback24208756 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntSofaCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Pluma_Azul"), gdjs.IntSofaCode.GDPluma_9595AzulObjects2);

{for(var i = 0, len = gdjs.IntSofaCode.GDPluma_9595AzulObjects2.length ;i < len;++i) {
    gdjs.IntSofaCode.GDPluma_9595AzulObjects2[i].deleteFromScene(runtimeScene);
}
}gdjs.IntSofaCode.localVariables.length = 0;
}
gdjs.IntSofaCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntSofaCode.localVariables);
for (const obj of gdjs.IntSofaCode.GDPluma_9595AzulObjects1) asyncObjectsList.addObject("Pluma_Azul", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.1), (runtimeScene) => (gdjs.IntSofaCode.asyncCallback24208756(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntSofaCode.eventsList1 = function(runtimeScene) {

{

gdjs.IntSofaCode.GDCoinObjects2.length = 0;

gdjs.IntSofaCode.GDCoin_95952Objects2.length = 0;

gdjs.IntSofaCode.GDCoin_95953Objects2.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.IntSofaCode.GDCoinObjects2_1final.length = 0;
gdjs.IntSofaCode.GDCoin_95952Objects2_1final.length = 0;
gdjs.IntSofaCode.GDCoin_95953Objects2_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.IntSofaCode.GDCoinObjects3);
for (var i = 0, k = 0, l = gdjs.IntSofaCode.GDCoinObjects3.length;i<l;++i) {
    if ( gdjs.IntSofaCode.GDCoinObjects3[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_1 = true;
        gdjs.IntSofaCode.GDCoinObjects3[k] = gdjs.IntSofaCode.GDCoinObjects3[i];
        ++k;
    }
}
gdjs.IntSofaCode.GDCoinObjects3.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.IntSofaCode.GDCoinObjects3.length; j < jLen ; ++j) {
        if ( gdjs.IntSofaCode.GDCoinObjects2_1final.indexOf(gdjs.IntSofaCode.GDCoinObjects3[j]) === -1 )
            gdjs.IntSofaCode.GDCoinObjects2_1final.push(gdjs.IntSofaCode.GDCoinObjects3[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Coin_2"), gdjs.IntSofaCode.GDCoin_95952Objects3);
for (var i = 0, k = 0, l = gdjs.IntSofaCode.GDCoin_95952Objects3.length;i<l;++i) {
    if ( gdjs.IntSofaCode.GDCoin_95952Objects3[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_1 = true;
        gdjs.IntSofaCode.GDCoin_95952Objects3[k] = gdjs.IntSofaCode.GDCoin_95952Objects3[i];
        ++k;
    }
}
gdjs.IntSofaCode.GDCoin_95952Objects3.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.IntSofaCode.GDCoin_95952Objects3.length; j < jLen ; ++j) {
        if ( gdjs.IntSofaCode.GDCoin_95952Objects2_1final.indexOf(gdjs.IntSofaCode.GDCoin_95952Objects3[j]) === -1 )
            gdjs.IntSofaCode.GDCoin_95952Objects2_1final.push(gdjs.IntSofaCode.GDCoin_95952Objects3[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Coin_3"), gdjs.IntSofaCode.GDCoin_95953Objects3);
for (var i = 0, k = 0, l = gdjs.IntSofaCode.GDCoin_95953Objects3.length;i<l;++i) {
    if ( gdjs.IntSofaCode.GDCoin_95953Objects3[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_1 = true;
        gdjs.IntSofaCode.GDCoin_95953Objects3[k] = gdjs.IntSofaCode.GDCoin_95953Objects3[i];
        ++k;
    }
}
gdjs.IntSofaCode.GDCoin_95953Objects3.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.IntSofaCode.GDCoin_95953Objects3.length; j < jLen ; ++j) {
        if ( gdjs.IntSofaCode.GDCoin_95953Objects2_1final.indexOf(gdjs.IntSofaCode.GDCoin_95953Objects3[j]) === -1 )
            gdjs.IntSofaCode.GDCoin_95953Objects2_1final.push(gdjs.IntSofaCode.GDCoin_95953Objects3[j]);
    }
}
}
{
gdjs.copyArray(gdjs.IntSofaCode.GDCoinObjects2_1final, gdjs.IntSofaCode.GDCoinObjects2);
gdjs.copyArray(gdjs.IntSofaCode.GDCoin_95952Objects2_1final, gdjs.IntSofaCode.GDCoin_95952Objects2);
gdjs.copyArray(gdjs.IntSofaCode.GDCoin_95953Objects2_1final, gdjs.IntSofaCode.GDCoin_95953Objects2);
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24212556);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\coin.mp3", 3, false, 25, 1);
}}

}


{

gdjs.IntSofaCode.GDPillow_95951Objects1.length = 0;

gdjs.IntSofaCode.GDPillow_95952Objects1.length = 0;

gdjs.IntSofaCode.GDPillow_95953Objects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.IntSofaCode.GDPillow_95951Objects1_1final.length = 0;
gdjs.IntSofaCode.GDPillow_95952Objects1_1final.length = 0;
gdjs.IntSofaCode.GDPillow_95953Objects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Pillow_1"), gdjs.IntSofaCode.GDPillow_95951Objects2);
for (var i = 0, k = 0, l = gdjs.IntSofaCode.GDPillow_95951Objects2.length;i<l;++i) {
    if ( gdjs.IntSofaCode.GDPillow_95951Objects2[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_1 = true;
        gdjs.IntSofaCode.GDPillow_95951Objects2[k] = gdjs.IntSofaCode.GDPillow_95951Objects2[i];
        ++k;
    }
}
gdjs.IntSofaCode.GDPillow_95951Objects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.IntSofaCode.GDPillow_95951Objects2.length; j < jLen ; ++j) {
        if ( gdjs.IntSofaCode.GDPillow_95951Objects1_1final.indexOf(gdjs.IntSofaCode.GDPillow_95951Objects2[j]) === -1 )
            gdjs.IntSofaCode.GDPillow_95951Objects1_1final.push(gdjs.IntSofaCode.GDPillow_95951Objects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Pillow_2"), gdjs.IntSofaCode.GDPillow_95952Objects2);
for (var i = 0, k = 0, l = gdjs.IntSofaCode.GDPillow_95952Objects2.length;i<l;++i) {
    if ( gdjs.IntSofaCode.GDPillow_95952Objects2[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_1 = true;
        gdjs.IntSofaCode.GDPillow_95952Objects2[k] = gdjs.IntSofaCode.GDPillow_95952Objects2[i];
        ++k;
    }
}
gdjs.IntSofaCode.GDPillow_95952Objects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.IntSofaCode.GDPillow_95952Objects2.length; j < jLen ; ++j) {
        if ( gdjs.IntSofaCode.GDPillow_95952Objects1_1final.indexOf(gdjs.IntSofaCode.GDPillow_95952Objects2[j]) === -1 )
            gdjs.IntSofaCode.GDPillow_95952Objects1_1final.push(gdjs.IntSofaCode.GDPillow_95952Objects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Pillow_3"), gdjs.IntSofaCode.GDPillow_95953Objects2);
for (var i = 0, k = 0, l = gdjs.IntSofaCode.GDPillow_95953Objects2.length;i<l;++i) {
    if ( gdjs.IntSofaCode.GDPillow_95953Objects2[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_1 = true;
        gdjs.IntSofaCode.GDPillow_95953Objects2[k] = gdjs.IntSofaCode.GDPillow_95953Objects2[i];
        ++k;
    }
}
gdjs.IntSofaCode.GDPillow_95953Objects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.IntSofaCode.GDPillow_95953Objects2.length; j < jLen ; ++j) {
        if ( gdjs.IntSofaCode.GDPillow_95953Objects1_1final.indexOf(gdjs.IntSofaCode.GDPillow_95953Objects2[j]) === -1 )
            gdjs.IntSofaCode.GDPillow_95953Objects1_1final.push(gdjs.IntSofaCode.GDPillow_95953Objects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.IntSofaCode.GDPillow_95951Objects1_1final, gdjs.IntSofaCode.GDPillow_95951Objects1);
gdjs.copyArray(gdjs.IntSofaCode.GDPillow_95952Objects1_1final, gdjs.IntSofaCode.GDPillow_95952Objects1);
gdjs.copyArray(gdjs.IntSofaCode.GDPillow_95953Objects1_1final, gdjs.IntSofaCode.GDPillow_95953Objects1);
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24213940);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\pillow.mp3", 3, false, 25, 1);
}}

}


};gdjs.IntSofaCode.mapOfGDgdjs_9546IntSofaCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.IntSofaCode.GDCursorObjects2});
gdjs.IntSofaCode.asyncCallback23438588 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntSofaCode.localVariables);
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}gdjs.IntSofaCode.localVariables.length = 0;
}
gdjs.IntSofaCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntSofaCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.IntSofaCode.asyncCallback23438588(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntSofaCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.IntSofaCode.GDCursorObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.IntSofaCode.mapOfGDgdjs_9546IntSofaCode_9546GDCursorObjects2Objects, 960, 540, "");
}{for(var i = 0, len = gdjs.IntSofaCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntSofaCode.GDCursorObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") >= 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntSofaCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntSofaCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntSofaCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeOutTimer") >= 0.6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntSofaCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntSofaCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntSofaCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
}
{ //Subevents
gdjs.IntSofaCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntSofaCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntSofaCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntSofaCode.GDCursorObjects2[i].getBehavior("Scale").setScale(0.25);
}
}{for(var i = 0, len = gdjs.IntSofaCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntSofaCode.GDCursorObjects2[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntSofaCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntSofaCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntSofaCode.GDCursorObjects2[i].getBehavior("Animation").setAnimationName("Close");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntSofaCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.IntSofaCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.IntSofaCode.GDCursorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}}

}


};gdjs.IntSofaCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeInTimer");
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24206948);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTimer");
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pluma_Azul"), gdjs.IntSofaCode.GDPluma_9595AzulObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntSofaCode.GDPluma_9595AzulObjects1.length;i<l;++i) {
    if ( gdjs.IntSofaCode.GDPluma_9595AzulObjects1[i].getBehavior("Draggable").wasJustDropped() ) {
        isConditionTrue_0 = true;
        gdjs.IntSofaCode.GDPluma_9595AzulObjects1[k] = gdjs.IntSofaCode.GDPluma_9595AzulObjects1[i];
        ++k;
    }
}
gdjs.IntSofaCode.GDPluma_9595AzulObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24207836);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\yippie.mp3", 5, false, 20, 1);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(6), true);
}
{ //Subevents
gdjs.IntSofaCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(6), false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pluma_Azul"), gdjs.IntSofaCode.GDPluma_9595AzulObjects1);
{for(var i = 0, len = gdjs.IntSofaCode.GDPluma_9595AzulObjects1.length ;i < len;++i) {
    gdjs.IntSofaCode.GDPluma_9595AzulObjects1[i].hide(false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(6), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pluma_Azul"), gdjs.IntSofaCode.GDPluma_9595AzulObjects1);
{for(var i = 0, len = gdjs.IntSofaCode.GDPluma_9595AzulObjects1.length ;i < len;++i) {
    gdjs.IntSofaCode.GDPluma_9595AzulObjects1[i].hide();
}
}}

}


{


gdjs.IntSofaCode.eventsList1(runtimeScene);
}


{


gdjs.IntSofaCode.eventsList3(runtimeScene);
}


};

gdjs.IntSofaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.IntSofaCode.GDBackground_9595SofaObjects1.length = 0;
gdjs.IntSofaCode.GDBackground_9595SofaObjects2.length = 0;
gdjs.IntSofaCode.GDBackground_9595SofaObjects3.length = 0;
gdjs.IntSofaCode.GDPillow_95951Objects1.length = 0;
gdjs.IntSofaCode.GDPillow_95951Objects2.length = 0;
gdjs.IntSofaCode.GDPillow_95951Objects3.length = 0;
gdjs.IntSofaCode.GDPillow_95952Objects1.length = 0;
gdjs.IntSofaCode.GDPillow_95952Objects2.length = 0;
gdjs.IntSofaCode.GDPillow_95952Objects3.length = 0;
gdjs.IntSofaCode.GDPillow_95953Objects1.length = 0;
gdjs.IntSofaCode.GDPillow_95953Objects2.length = 0;
gdjs.IntSofaCode.GDPillow_95953Objects3.length = 0;
gdjs.IntSofaCode.GDPluma_9595AzulObjects1.length = 0;
gdjs.IntSofaCode.GDPluma_9595AzulObjects2.length = 0;
gdjs.IntSofaCode.GDPluma_9595AzulObjects3.length = 0;
gdjs.IntSofaCode.GDCoinObjects1.length = 0;
gdjs.IntSofaCode.GDCoinObjects2.length = 0;
gdjs.IntSofaCode.GDCoinObjects3.length = 0;
gdjs.IntSofaCode.GDButtonObjects1.length = 0;
gdjs.IntSofaCode.GDButtonObjects2.length = 0;
gdjs.IntSofaCode.GDButtonObjects3.length = 0;
gdjs.IntSofaCode.GDCoin_95952Objects1.length = 0;
gdjs.IntSofaCode.GDCoin_95952Objects2.length = 0;
gdjs.IntSofaCode.GDCoin_95952Objects3.length = 0;
gdjs.IntSofaCode.GDCoin_95953Objects1.length = 0;
gdjs.IntSofaCode.GDCoin_95953Objects2.length = 0;
gdjs.IntSofaCode.GDCoin_95953Objects3.length = 0;
gdjs.IntSofaCode.GDClipObjects1.length = 0;
gdjs.IntSofaCode.GDClipObjects2.length = 0;
gdjs.IntSofaCode.GDClipObjects3.length = 0;
gdjs.IntSofaCode.GDHair_9595RubberObjects1.length = 0;
gdjs.IntSofaCode.GDHair_9595RubberObjects2.length = 0;
gdjs.IntSofaCode.GDHair_9595RubberObjects3.length = 0;
gdjs.IntSofaCode.GDCursorObjects1.length = 0;
gdjs.IntSofaCode.GDCursorObjects2.length = 0;
gdjs.IntSofaCode.GDCursorObjects3.length = 0;

gdjs.IntSofaCode.eventsList4(runtimeScene);
gdjs.IntSofaCode.GDBackground_9595SofaObjects1.length = 0;
gdjs.IntSofaCode.GDBackground_9595SofaObjects2.length = 0;
gdjs.IntSofaCode.GDBackground_9595SofaObjects3.length = 0;
gdjs.IntSofaCode.GDPillow_95951Objects1.length = 0;
gdjs.IntSofaCode.GDPillow_95951Objects2.length = 0;
gdjs.IntSofaCode.GDPillow_95951Objects3.length = 0;
gdjs.IntSofaCode.GDPillow_95952Objects1.length = 0;
gdjs.IntSofaCode.GDPillow_95952Objects2.length = 0;
gdjs.IntSofaCode.GDPillow_95952Objects3.length = 0;
gdjs.IntSofaCode.GDPillow_95953Objects1.length = 0;
gdjs.IntSofaCode.GDPillow_95953Objects2.length = 0;
gdjs.IntSofaCode.GDPillow_95953Objects3.length = 0;
gdjs.IntSofaCode.GDPluma_9595AzulObjects1.length = 0;
gdjs.IntSofaCode.GDPluma_9595AzulObjects2.length = 0;
gdjs.IntSofaCode.GDPluma_9595AzulObjects3.length = 0;
gdjs.IntSofaCode.GDCoinObjects1.length = 0;
gdjs.IntSofaCode.GDCoinObjects2.length = 0;
gdjs.IntSofaCode.GDCoinObjects3.length = 0;
gdjs.IntSofaCode.GDButtonObjects1.length = 0;
gdjs.IntSofaCode.GDButtonObjects2.length = 0;
gdjs.IntSofaCode.GDButtonObjects3.length = 0;
gdjs.IntSofaCode.GDCoin_95952Objects1.length = 0;
gdjs.IntSofaCode.GDCoin_95952Objects2.length = 0;
gdjs.IntSofaCode.GDCoin_95952Objects3.length = 0;
gdjs.IntSofaCode.GDCoin_95953Objects1.length = 0;
gdjs.IntSofaCode.GDCoin_95953Objects2.length = 0;
gdjs.IntSofaCode.GDCoin_95953Objects3.length = 0;
gdjs.IntSofaCode.GDClipObjects1.length = 0;
gdjs.IntSofaCode.GDClipObjects2.length = 0;
gdjs.IntSofaCode.GDClipObjects3.length = 0;
gdjs.IntSofaCode.GDHair_9595RubberObjects1.length = 0;
gdjs.IntSofaCode.GDHair_9595RubberObjects2.length = 0;
gdjs.IntSofaCode.GDHair_9595RubberObjects3.length = 0;
gdjs.IntSofaCode.GDCursorObjects1.length = 0;
gdjs.IntSofaCode.GDCursorObjects2.length = 0;
gdjs.IntSofaCode.GDCursorObjects3.length = 0;


return;

}

gdjs['IntSofaCode'] = gdjs.IntSofaCode;
