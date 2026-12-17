/* The MIT License
Copyright (c) Erin Catto, Ali Shakiba

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */
;
(function(global,factory){typeof exports==="object"&&typeof module!=="undefined"?factory(exports):typeof define==="function"&&define.amd?define(["exports"],factory):(global=typeof globalThis!=="undefined"?globalThis:global||self,factory(global.planck={}))})(this,(function(exports2){"use strict";
/**
 * Planck.js v1.4.2
 * @license The MIT license
 * @copyright Copyright (c) 2025 Erin Catto, Ali Shakiba
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
/*! *****************************************************************************
      Copyright (c) Microsoft Corporation.
  
      Permission to use, copy, modify, and/or distribute this software for any
      purpose with or without fee is hereby granted.
  
      THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
      REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
      AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
      INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
      LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
      OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
      PERFORMANCE OF THIS SOFTWARE.
      ***************************************************************************** */var extendStatics=function(d2,b2){extendStatics=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(d3,b3){d3.__proto__=b3}||function(d3,b3){for(var p in b3)if(Object.prototype.hasOwnProperty.call(b3,p))d3[p]=b3[p]};return extendStatics(d2,b2)};function __extends(d2,b2){if(typeof b2!=="function"&&b2!==null)throw new TypeError("Class extends value "+String(b2)+" is not a constructor or null");extendStatics(d2,b2);function __(){this.constructor=d2}d2.prototype=b2===null?Object.create(b2):(__.prototype=b2.prototype,new __)}var __assign=function(){__assign=Object.assign||function __assign2(t){for(var s2,i=1,n2=arguments.length;i<n2;i++){s2=arguments[i];for(var p in s2)if(Object.prototype.hasOwnProperty.call(s2,p))t[p]=s2[p]}return t};return __assign.apply(this,arguments)};var options=function(input2,defaults){if(input2===null||typeof input2==="undefined"){input2={}}var output2=__assign({},input2);for(var key in defaults){if(defaults.hasOwnProperty(key)&&typeof input2[key]==="undefined"){output2[key]=defaults[key]}}if(typeof Object.getOwnPropertySymbols==="function"){var symbols=Object.getOwnPropertySymbols(defaults);for(var i=0;i<symbols.length;i++){var symbol=symbols[i];if(defaults.propertyIsEnumerable(symbol)&&typeof input2[symbol]==="undefined"){output2[symbol]=defaults[symbol]}}}return output2};var math_random=Math.random;var EPSILON=1e-9;var isFinite=Number.isFinite;function nextPowerOfTwo(x2){x2|=x2>>1;x2|=x2>>2;x2|=x2>>4;x2|=x2>>8;x2|=x2>>16;return x2+1}function isPowerOfTwo(x2){return x2>0&&(x2&x2-1)===0}function mod(num,min,max){if(typeof min==="undefined"){max=1;min=0}else if(typeof max==="undefined"){max=min;min=0}if(max>min){num=(num-min)%(max-min);return num+(num<0?max:min)}else{num=(num-max)%(min-max);return num+(num<=0?min:max)}}function clamp(num,min,max){if(num<min){return min}else if(num>max){return max}else{return num}}function random(min,max){if(typeof min==="undefined"){max=1;min=0}else if(typeof max==="undefined"){max=min;min=0}return min===max?min:math_random()*(max-min)+min}var math=Object.create(Math);math.EPSILON=EPSILON;math.isFinite=isFinite;math.nextPowerOfTwo=nextPowerOfTwo;math.isPowerOfTwo=isPowerOfTwo;math.mod=mod;math.clamp=clamp;math.random=random;var math_abs$9=Math.abs;var math_sqrt$5=Math.sqrt;var math_max$8=Math.max;var math_min$8=Math.min;var Vec2=function(){function Vec22(x2,y){if(!(this instanceof Vec22)){return new Vec22(x2,y)}if(typeof x2==="undefined"){this.x=0;this.y=0}else if(typeof x2==="object"){this.x=x2.x;this.y=x2.y}else{this.x=x2;this.y=y}}Vec22.prototype._serialize=function(){return{x:this.x,y:this.y}};Vec22._deserialize=function(data){var obj=Object.create(Vec22.prototype);obj.x=data.x;obj.y=data.y;return obj};Vec22.zero=function(){var obj=Object.create(Vec22.prototype);obj.x=0;obj.y=0;return obj};Vec22.neo=function(x2,y){var obj=Object.create(Vec22.prototype);obj.x=x2;obj.y=y;return obj};Vec22.clone=function(v3){return Vec22.neo(v3.x,v3.y)};Vec22.prototype.toString=function(){return JSON.stringify(this)};Vec22.isValid=function(obj){if(obj===null||typeof obj==="undefined"){return false}return Number.isFinite(obj.x)&&Number.isFinite(obj.y)};Vec22.assert=function(o){};Vec22.prototype.clone=function(){return Vec22.clone(this)};Vec22.prototype.setZero=function(){this.x=0;this.y=0;return this};Vec22.prototype.set=function(x2,y){if(typeof x2==="object"){this.x=x2.x;this.y=x2.y}else{this.x=x2;this.y=y}return this};Vec22.prototype.setNum=function(x2,y){this.x=x2;this.y=y;return this};Vec22.prototype.setVec2=function(value){this.x=value.x;this.y=value.y;return this};Vec22.prototype.wSet=function(a2,v3,b2,w){if(typeof b2!=="undefined"||typeof w!=="undefined"){return this.setCombine(a2,v3,b2,w)}else{return this.setMul(a2,v3)}};Vec22.prototype.setCombine=function(a2,v3,b2,w){var x2=a2*v3.x+b2*w.x;var y=a2*v3.y+b2*w.y;this.x=x2;this.y=y;return this};Vec22.prototype.setMul=function(a2,v3){var x2=a2*v3.x;var y=a2*v3.y;this.x=x2;this.y=y;return this};Vec22.prototype.add=function(w){this.x+=w.x;this.y+=w.y;return this};Vec22.prototype.wAdd=function(a2,v3,b2,w){if(typeof b2!=="undefined"||typeof w!=="undefined"){return this.addCombine(a2,v3,b2,w)}else{return this.addMul(a2,v3)}};Vec22.prototype.addCombine=function(a2,v3,b2,w){var x2=a2*v3.x+b2*w.x;var y=a2*v3.y+b2*w.y;this.x+=x2;this.y+=y;return this};Vec22.prototype.addMul=function(a2,v3){var x2=a2*v3.x;var y=a2*v3.y;this.x+=x2;this.y+=y;return this};Vec22.prototype.wSub=function(a2,v3,b2,w){if(typeof b2!=="undefined"||typeof w!=="undefined"){return this.subCombine(a2,v3,b2,w)}else{return this.subMul(a2,v3)}};Vec22.prototype.subCombine=function(a2,v3,b2,w){var x2=a2*v3.x+b2*w.x;var y=a2*v3.y+b2*w.y;this.x-=x2;this.y-=y;return this};Vec22.prototype.subMul=function(a2,v3){var x2=a2*v3.x;var y=a2*v3.y;this.x-=x2;this.y-=y;return this};Vec22.prototype.sub=function(w){this.x-=w.x;this.y-=w.y;return this};Vec22.prototype.mul=function(m){this.x*=m;this.y*=m;return this};Vec22.prototype.length=function(){return Vec22.lengthOf(this)};Vec22.prototype.lengthSquared=function(){return Vec22.lengthSquared(this)};Vec22.prototype.normalize=function(){var length=this.length();if(length<EPSILON){return 0}var invLength=1/length;this.x*=invLength;this.y*=invLength;return length};Vec22.normalize=function(v3){var length=Vec22.lengthOf(v3);if(length<EPSILON){return Vec22.zero()}var invLength=1/length;return Vec22.neo(v3.x*invLength,v3.y*invLength)};Vec22.lengthOf=function(v3){return math_sqrt$5(v3.x*v3.x+v3.y*v3.y)};Vec22.lengthSquared=function(v3){return v3.x*v3.x+v3.y*v3.y};Vec22.distance=function(v3,w){var dx=v3.x-w.x;var dy=v3.y-w.y;return math_sqrt$5(dx*dx+dy*dy)};Vec22.distanceSquared=function(v3,w){var dx=v3.x-w.x;var dy=v3.y-w.y;return dx*dx+dy*dy};Vec22.areEqual=function(v3,w){return v3===w||typeof w==="object"&&w!==null&&v3.x===w.x&&v3.y===w.y};Vec22.skew=function(v3){return Vec22.neo(-v3.y,v3.x)};Vec22.dot=function(v3,w){return v3.x*w.x+v3.y*w.y};Vec22.cross=function(v3,w){if(typeof w==="number"){return Vec22.neo(w*v3.y,-w*v3.x)}else if(typeof v3==="number"){return Vec22.neo(-v3*w.y,v3*w.x)}else{return v3.x*w.y-v3.y*w.x}};Vec22.crossVec2Vec2=function(v3,w){return v3.x*w.y-v3.y*w.x};Vec22.crossVec2Num=function(v3,w){return Vec22.neo(w*v3.y,-w*v3.x)};Vec22.crossNumVec2=function(v3,w){return Vec22.neo(-v3*w.y,v3*w.x)};Vec22.addCross=function(a2,v3,w){if(typeof w==="number"){return Vec22.neo(w*v3.y+a2.x,-w*v3.x+a2.y)}else if(typeof v3==="number"){return Vec22.neo(-v3*w.y+a2.x,v3*w.x+a2.y)}};Vec22.addCrossVec2Num=function(a2,v3,w){return Vec22.neo(w*v3.y+a2.x,-w*v3.x+a2.y)};Vec22.addCrossNumVec2=function(a2,v3,w){return Vec22.neo(-v3*w.y+a2.x,v3*w.x+a2.y)};Vec22.add=function(v3,w){return Vec22.neo(v3.x+w.x,v3.y+w.y)};Vec22.wAdd=function(a2,v3,b2,w){if(typeof b2!=="undefined"||typeof w!=="undefined"){return Vec22.combine(a2,v3,b2,w)}else{return Vec22.mulNumVec2(a2,v3)}};Vec22.combine=function(a2,v3,b2,w){return Vec22.zero().setCombine(a2,v3,b2,w)};Vec22.sub=function(v3,w){return Vec22.neo(v3.x-w.x,v3.y-w.y)};Vec22.mul=function(a2,b2){if(typeof a2==="object"){return Vec22.neo(a2.x*b2,a2.y*b2)}else if(typeof b2==="object"){return Vec22.neo(a2*b2.x,a2*b2.y)}};Vec22.mulVec2Num=function(a2,b2){return Vec22.neo(a2.x*b2,a2.y*b2)};Vec22.mulNumVec2=function(a2,b2){return Vec22.neo(a2*b2.x,a2*b2.y)};Vec22.prototype.neg=function(){this.x=-this.x;this.y=-this.y;return this};Vec22.neg=function(v3){return Vec22.neo(-v3.x,-v3.y)};Vec22.abs=function(v3){return Vec22.neo(math_abs$9(v3.x),math_abs$9(v3.y))};Vec22.mid=function(v3,w){return Vec22.neo((v3.x+w.x)*.5,(v3.y+w.y)*.5)};Vec22.upper=function(v3,w){return Vec22.neo(math_max$8(v3.x,w.x),math_max$8(v3.y,w.y))};Vec22.lower=function(v3,w){return Vec22.neo(math_min$8(v3.x,w.x),math_min$8(v3.y,w.y))};Vec22.prototype.clamp=function(max){var lengthSqr=this.x*this.x+this.y*this.y;if(lengthSqr>max*max){var scale=max/math_sqrt$5(lengthSqr);this.x*=scale;this.y*=scale}return this};Vec22.clamp=function(v3,max){var r=Vec22.neo(v3.x,v3.y);r.clamp(max);return r};Vec22.clampVec2=function(v3,min,max){return{x:clamp(v3.x,min===null||min===void 0?void 0:min.x,max===null||max===void 0?void 0:max.x),y:clamp(v3.y,min===null||min===void 0?void 0:min.y,max===null||max===void 0?void 0:max.y)}};Vec22.scaleFn=function(x2,y){return function(v3){return Vec22.neo(v3.x*x2,v3.y*y)}};Vec22.translateFn=function(x2,y){return function(v3){return Vec22.neo(v3.x+x2,v3.y+y)}};return Vec22}();var math_max$7=Math.max;var math_min$7=Math.min;var AABB=function(){function AABB2(lower,upper){if(!(this instanceof AABB2)){return new AABB2(lower,upper)}this.lowerBound=Vec2.zero();this.upperBound=Vec2.zero();if(typeof lower==="object"){this.lowerBound.setVec2(lower)}if(typeof upper==="object"){this.upperBound.setVec2(upper)}else if(typeof lower==="object"){this.upperBound.setVec2(lower)}}AABB2.prototype.isValid=function(){return AABB2.isValid(this)};AABB2.isValid=function(obj){if(obj===null||typeof obj==="undefined"){return false}return Vec2.isValid(obj.lowerBound)&&Vec2.isValid(obj.upperBound)&&Vec2.sub(obj.upperBound,obj.lowerBound).lengthSquared()>=0};AABB2.assert=function(o){};AABB2.prototype.getCenter=function(){return Vec2.neo((this.lowerBound.x+this.upperBound.x)*.5,(this.lowerBound.y+this.upperBound.y)*.5)};AABB2.prototype.getExtents=function(){return Vec2.neo((this.upperBound.x-this.lowerBound.x)*.5,(this.upperBound.y-this.lowerBound.y)*.5)};AABB2.prototype.getPerimeter=function(){return 2*(this.upperBound.x-this.lowerBound.x+this.upperBound.y-this.lowerBound.y)};AABB2.prototype.combine=function(a2,b2){b2=b2||this;var lowerA=a2.lowerBound;var upperA=a2.upperBound;var lowerB=b2.lowerBound;var upperB=b2.upperBound;var lowerX=math_min$7(lowerA.x,lowerB.x);var lowerY=math_min$7(lowerA.y,lowerB.y);var upperX=math_max$7(upperB.x,upperA.x);var upperY=math_max$7(upperB.y,upperA.y);this.lowerBound.setNum(lowerX,lowerY);this.upperBound.setNum(upperX,upperY)};AABB2.prototype.combinePoints=function(a2,b2){this.lowerBound.setNum(math_min$7(a2.x,b2.x),math_min$7(a2.y,b2.y));this.upperBound.setNum(math_max$7(a2.x,b2.x),math_max$7(a2.y,b2.y))};AABB2.prototype.set=function(aabb){this.lowerBound.setNum(aabb.lowerBound.x,aabb.lowerBound.y);this.upperBound.setNum(aabb.upperBound.x,aabb.upperBound.y)};AABB2.prototype.contains=function(aabb){var result=true;result=result&&this.lowerBound.x<=aabb.lowerBound.x;result=result&&this.lowerBound.y<=aabb.lowerBound.y;result=result&&aabb.upperBound.x<=this.upperBound.x;result=result&&aabb.upperBound.y<=this.upperBound.y;return result};AABB2.prototype.extend=function(value){AABB2.extend(this,value);return this};AABB2.extend=function(out,value){out.lowerBound.x-=value;out.lowerBound.y-=value;out.upperBound.x+=value;out.upperBound.y+=value;return out};AABB2.testOverlap=function(a2,b2){var d1x=b2.lowerBound.x-a2.upperBound.x;var d2x=a2.lowerBound.x-b2.upperBound.x;var d1y=b2.lowerBound.y-a2.upperBound.y;var d2y=a2.lowerBound.y-b2.upperBound.y;if(d1x>0||d1y>0||d2x>0||d2y>0){return false}return true};AABB2.areEqual=function(a2,b2){return Vec2.areEqual(a2.lowerBound,b2.lowerBound)&&Vec2.areEqual(a2.upperBound,b2.upperBound)};AABB2.diff=function(a2,b2){var wD=math_max$7(0,math_min$7(a2.upperBound.x,b2.upperBound.x)-math_max$7(b2.lowerBound.x,a2.lowerBound.x));var hD=math_max$7(0,math_min$7(a2.upperBound.y,b2.upperBound.y)-math_max$7(b2.lowerBound.y,a2.lowerBound.y));var wA=a2.upperBound.x-a2.lowerBound.x;var hA=a2.upperBound.y-a2.lowerBound.y;var wB=b2.upperBound.x-b2.lowerBound.x;var hB=b2.upperBound.y-b2.lowerBound.y;return wA*hA+wB*hB-wD*hD};AABB2.prototype.rayCast=function(output2,input2){var tmin=-Infinity;var tmax=Infinity;var p=input2.p1;var d2=Vec2.sub(input2.p2,input2.p1);var absD=Vec2.abs(d2);var normal3=Vec2.zero();{if(absD.x<EPSILON){if(p.x<this.lowerBound.x||this.upperBound.x<p.x){return false}}else{var inv_d=1/d2.x;var t1=(this.lowerBound.x-p.x)*inv_d;var t2=(this.upperBound.x-p.x)*inv_d;var s2=-1;if(t1>t2){var temp3=t1;t1=t2;t2=temp3;s2=1}if(t1>tmin){normal3.setZero();normal3.x=s2;tmin=t1}tmax=math_min$7(tmax,t2);if(tmin>tmax){return false}}}{if(absD.y<EPSILON){if(p.y<this.lowerBound.y||this.upperBound.y<p.y){return false}}else{var inv_d=1/d2.y;var t1=(this.lowerBound.y-p.y)*inv_d;var t2=(this.upperBound.y-p.y)*inv_d;var s2=-1;if(t1>t2){var temp3=t1;t1=t2;t2=temp3;s2=1}if(t1>tmin){normal3.setZero();normal3.y=s2;tmin=t1}tmax=math_min$7(tmax,t2);if(tmin>tmax){return false}}}if(tmin<0||input2.maxFraction<tmin){return false}output2.fraction=tmin;output2.normal=normal3;return true};AABB2.prototype.toString=function(){return JSON.stringify(this)};AABB2.combinePoints=function(out,a2,b2){out.lowerBound.x=math_min$7(a2.x,b2.x);out.lowerBound.y=math_min$7(a2.y,b2.y);out.upperBound.x=math_max$7(a2.x,b2.x);out.upperBound.y=math_max$7(a2.y,b2.y);return out};AABB2.combinedPerimeter=function(a2,b2){var lx=math_min$7(a2.lowerBound.x,b2.lowerBound.x);var ly=math_min$7(a2.lowerBound.y,b2.lowerBound.y);var ux=math_max$7(a2.upperBound.x,b2.upperBound.x);var uy=math_max$7(a2.upperBound.y,b2.upperBound.y);return 2*(ux-lx+uy-ly)};return AABB2}();var math_PI$6=Math.PI;var Settings=function(){function Settings2(){}Object.defineProperty(Settings2,"polygonRadius",{get:function(){return 2*Settings2.linearSlop},enumerable:false,configurable:true});Settings2.lengthUnitsPerMeter=1;Settings2.maxManifoldPoints=2;Settings2.maxPolygonVertices=12;Settings2.aabbExtension=.1;Settings2.aabbMultiplier=2;Settings2.linearSlop=.005;Settings2.angularSlop=2/180*math_PI$6;Settings2.maxSubSteps=8;Settings2.maxTOIContacts=32;Settings2.maxTOIIterations=20;Settings2.maxDistanceIterations=20;Settings2.velocityThreshold=1;Settings2.maxLinearCorrection=.2;Settings2.maxAngularCorrection=8/180*math_PI$6;Settings2.maxTranslation=2;Settings2.maxRotation=.5*math_PI$6;Settings2.baumgarte=.2;Settings2.toiBaugarte=.75;Settings2.timeToSleep=.5;Settings2.linearSleepTolerance=.01;Settings2.angularSleepTolerance=2/180*math_PI$6;return Settings2}();var SettingsInternal=function(){function SettingsInternal2(){}Object.defineProperty(SettingsInternal2,"maxManifoldPoints",{get:function(){return Settings.maxManifoldPoints},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"maxPolygonVertices",{get:function(){return Settings.maxPolygonVertices},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"aabbExtension",{get:function(){return Settings.aabbExtension*Settings.lengthUnitsPerMeter},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"aabbMultiplier",{get:function(){return Settings.aabbMultiplier},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"linearSlop",{get:function(){return Settings.linearSlop*Settings.lengthUnitsPerMeter},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"linearSlopSquared",{get:function(){return Settings.linearSlop*Settings.lengthUnitsPerMeter*Settings.linearSlop*Settings.lengthUnitsPerMeter},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"angularSlop",{get:function(){return Settings.angularSlop},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"polygonRadius",{get:function(){return 2*Settings.linearSlop},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"maxSubSteps",{get:function(){return Settings.maxSubSteps},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"maxTOIContacts",{get:function(){return Settings.maxTOIContacts},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"maxTOIIterations",{get:function(){return Settings.maxTOIIterations},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"maxDistanceIterations",{get:function(){return Settings.maxDistanceIterations},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"velocityThreshold",{get:function(){return Settings.velocityThreshold*Settings.lengthUnitsPerMeter},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"maxLinearCorrection",{get:function(){return Settings.maxLinearCorrection*Settings.lengthUnitsPerMeter},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"maxAngularCorrection",{get:function(){return Settings.maxAngularCorrection},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"maxTranslation",{get:function(){return Settings.maxTranslation*Settings.lengthUnitsPerMeter},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"maxTranslationSquared",{get:function(){return Settings.maxTranslation*Settings.lengthUnitsPerMeter*Settings.maxTranslation*Settings.lengthUnitsPerMeter},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"maxRotation",{get:function(){return Settings.maxRotation},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"maxRotationSquared",{get:function(){return Settings.maxRotation*Settings.maxRotation},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"baumgarte",{get:function(){return Settings.baumgarte},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"toiBaugarte",{get:function(){return Settings.toiBaugarte},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"timeToSleep",{get:function(){return Settings.timeToSleep},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"linearSleepTolerance",{get:function(){return Settings.linearSleepTolerance*Settings.lengthUnitsPerMeter},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"linearSleepToleranceSqr",{get:function(){return Settings.linearSleepTolerance*Settings.lengthUnitsPerMeter*Settings.linearSleepTolerance*Settings.lengthUnitsPerMeter},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"angularSleepTolerance",{get:function(){return Settings.angularSleepTolerance},enumerable:false,configurable:true});Object.defineProperty(SettingsInternal2,"angularSleepToleranceSqr",{get:function(){return Settings.angularSleepTolerance*Settings.angularSleepTolerance},enumerable:false,configurable:true});return SettingsInternal2}();var Pool=function(){function Pool2(opts){this._list=[];this._max=Infinity;this._hasCreateFn=false;this._createCount=0;this._hasAllocateFn=false;this._allocateCount=0;this._hasReleaseFn=false;this._releaseCount=0;this._hasDisposeFn=false;this._disposeCount=0;this._list=[];this._max=opts.max||this._max;this._createFn=opts.create;this._hasCreateFn=typeof this._createFn==="function";this._allocateFn=opts.allocate;this._hasAllocateFn=typeof this._allocateFn==="function";this._releaseFn=opts.release;this._hasReleaseFn=typeof this._releaseFn==="function";this._disposeFn=opts.dispose;this._hasDisposeFn=typeof this._disposeFn==="function"}Pool2.prototype.max=function(n2){if(typeof n2==="number"){this._max=n2;return this}return this._max};Pool2.prototype.size=function(){return this._list.length};Pool2.prototype.allocate=function(){var item;if(this._list.length>0){item=this._list.shift()}else{this._createCount++;if(this._hasCreateFn){item=this._createFn()}else{item={}}}this._allocateCount++;if(this._hasAllocateFn){this._allocateFn(item)}return item};Pool2.prototype.release=function(item){if(this._list.length<this._max){this._releaseCount++;if(this._hasReleaseFn){this._releaseFn(item)}this._list.push(item)}else{this._disposeCount++;if(this._hasDisposeFn){item=this._disposeFn(item)}}};Pool2.prototype.toString=function(){return" +"+this._createCount+" >"+this._allocateCount+" <"+this._releaseCount+" -"+this._disposeCount+" ="+this._list.length+"/"+this._max};return Pool2}();var math_abs$8=Math.abs;var math_max$6=Math.max;var TreeNode=function(){function TreeNode2(id){this.aabb=new AABB;this.userData=null;this.parent=null;this.child1=null;this.child2=null;this.height=-1;this.id=id}TreeNode2.prototype.toString=function(){return this.id+": "+this.userData};TreeNode2.prototype.isLeaf=function(){return this.child1==null};return TreeNode2}();var poolTreeNode=new Pool({create:function(){return new TreeNode},release:function(node){node.userData=null;node.parent=null;node.child1=null;node.child2=null;node.height=-1;node.id=void 0}});var DynamicTree=function(){function DynamicTree2(){this.inputPool=new Pool({create:function(){return{}},release:function(stack){}});this.stackPool=new Pool({create:function(){return[]},release:function(stack){stack.length=0}});this.iteratorPool=new Pool({create:function(){return new Iterator},release:function(iterator){iterator.close()}});this.m_root=null;this.m_nodes={};this.m_lastProxyId=0}DynamicTree2.prototype.getUserData=function(id){var node=this.m_nodes[id];return node.userData};DynamicTree2.prototype.getFatAABB=function(id){var node=this.m_nodes[id];return node.aabb};DynamicTree2.prototype.allocateNode=function(){var node=poolTreeNode.allocate();node.id=++this.m_lastProxyId;this.m_nodes[node.id]=node;return node};DynamicTree2.prototype.freeNode=function(node){delete this.m_nodes[node.id];poolTreeNode.release(node)};DynamicTree2.prototype.createProxy=function(aabb,userData){var node=this.allocateNode();node.aabb.set(aabb);AABB.extend(node.aabb,SettingsInternal.aabbExtension);node.userData=userData;node.height=0;this.insertLeaf(node);return node.id};DynamicTree2.prototype.destroyProxy=function(id){var node=this.m_nodes[id];this.removeLeaf(node);this.freeNode(node)};DynamicTree2.prototype.moveProxy=function(id,aabb,d2){var node=this.m_nodes[id];if(node.aabb.contains(aabb)){return false}this.removeLeaf(node);node.aabb.set(aabb);aabb=node.aabb;AABB.extend(aabb,SettingsInternal.aabbExtension);if(d2.x<0){aabb.lowerBound.x+=d2.x*SettingsInternal.aabbMultiplier}else{aabb.upperBound.x+=d2.x*SettingsInternal.aabbMultiplier}if(d2.y<0){aabb.lowerBound.y+=d2.y*SettingsInternal.aabbMultiplier}else{aabb.upperBound.y+=d2.y*SettingsInternal.aabbMultiplier}this.insertLeaf(node);return true};DynamicTree2.prototype.insertLeaf=function(leaf){if(this.m_root==null){this.m_root=leaf;this.m_root.parent=null;return}var leafAABB=leaf.aabb;var index=this.m_root;while(!index.isLeaf()){var child1=index.child1;var child2=index.child2;var area=index.aabb.getPerimeter();var combinedArea=AABB.combinedPerimeter(index.aabb,leafAABB);var cost=2*combinedArea;var inheritanceCost=2*(combinedArea-area);var newArea1=AABB.combinedPerimeter(leafAABB,child1.aabb);var cost1=newArea1+inheritanceCost;if(!child1.isLeaf()){var oldArea=child1.aabb.getPerimeter();cost1-=oldArea}var newArea2=AABB.combinedPerimeter(leafAABB,child2.aabb);var cost2=newArea2+inheritanceCost;if(!child2.isLeaf()){var oldArea=child2.aabb.getPerimeter();cost2-=oldArea}if(cost<cost1&&cost<cost2){break}if(cost1<cost2){index=child1}else{index=child2}}var sibling=index;var oldParent=sibling.parent;var newParent=this.allocateNode();newParent.parent=oldParent;newParent.userData=null;newParent.aabb.combine(leafAABB,sibling.aabb);newParent.height=sibling.height+1;if(oldParent!=null){if(oldParent.child1===sibling){oldParent.child1=newParent}else{oldParent.child2=newParent}newParent.child1=sibling;newParent.child2=leaf;sibling.parent=newParent;leaf.parent=newParent}else{newParent.child1=sibling;newParent.child2=leaf;sibling.parent=newParent;leaf.parent=newParent;this.m_root=newParent}index=leaf.parent;while(index!=null){index=this.balance(index);var child1=index.child1;var child2=index.child2;index.height=1+math_max$6(child1.height,child2.height);index.aabb.combine(child1.aabb,child2.aabb);index=index.parent}};DynamicTree2.prototype.removeLeaf=function(leaf){if(leaf===this.m_root){this.m_root=null;return}var parent=leaf.parent;var grandParent=parent.parent;var sibling;if(parent.child1===leaf){sibling=parent.child2}else{sibling=parent.child1}if(grandParent!=null){if(grandParent.child1===parent){grandParent.child1=sibling}else{grandParent.child2=sibling}sibling.parent=grandParent;this.freeNode(parent);var index=grandParent;while(index!=null){index=this.balance(index);var child1=index.child1;var child2=index.child2;index.aabb.combine(child1.aabb,child2.aabb);index.height=1+math_max$6(child1.height,child2.height);index=index.parent}}else{this.m_root=sibling;sibling.parent=null;this.freeNode(parent)}};DynamicTree2.prototype.balance=function(iA){var A=iA;if(A.isLeaf()||A.height<2){return iA}var B=A.child1;var C=A.child2;var balance=C.height-B.height;if(balance>1){var F=C.child1;var G=C.child2;C.child1=A;C.parent=A.parent;A.parent=C;if(C.parent!=null){if(C.parent.child1===iA){C.parent.child1=C}else{C.parent.child2=C}}else{this.m_root=C}if(F.height>G.height){C.child2=F;A.child2=G;G.parent=A;A.aabb.combine(B.aabb,G.aabb);C.aabb.combine(A.aabb,F.aabb);A.height=1+math_max$6(B.height,G.height);C.height=1+math_max$6(A.height,F.height)}else{C.child2=G;A.child2=F;F.parent=A;A.aabb.combine(B.aabb,F.aabb);C.aabb.combine(A.aabb,G.aabb);A.height=1+math_max$6(B.height,F.height);C.height=1+math_max$6(A.height,G.height)}return C}if(balance<-1){var D=B.child1;var E=B.child2;B.child1=A;B.parent=A.parent;A.parent=B;if(B.parent!=null){if(B.parent.child1===A){B.parent.child1=B}else{B.parent.child2=B}}else{this.m_root=B}if(D.height>E.height){B.child2=D;A.child1=E;E.parent=A;A.aabb.combine(C.aabb,E.aabb);B.aabb.combine(A.aabb,D.aabb);A.height=1+math_max$6(C.height,E.height);B.height=1+math_max$6(A.height,D.height)}else{B.child2=E;A.child1=D;D.parent=A;A.aabb.combine(C.aabb,D.aabb);B.aabb.combine(A.aabb,E.aabb);A.height=1+math_max$6(C.height,D.height);B.height=1+math_max$6(A.height,E.height)}return B}return A};DynamicTree2.prototype.getHeight=function(){if(this.m_root==null){return 0}return this.m_root.height};DynamicTree2.prototype.getAreaRatio=function(){if(this.m_root==null){return 0}var root=this.m_root;var rootArea=root.aabb.getPerimeter();var totalArea=0;var node;var it=this.iteratorPool.allocate().preorder(this.m_root);while(node=it.next()){if(node.height<0){continue}totalArea+=node.aabb.getPerimeter()}this.iteratorPool.release(it);return totalArea/rootArea};DynamicTree2.prototype.computeHeight=function(id){var node;if(typeof id!=="undefined"){node=this.m_nodes[id]}else{node=this.m_root}if(node.isLeaf()){return 0}var height1=this.computeHeight(node.child1.id);var height2=this.computeHeight(node.child2.id);return 1+math_max$6(height1,height2)};DynamicTree2.prototype.validateStructure=function(node){if(node==null){return}if(node===this.m_root);var child1=node.child1;var child2=node.child2;if(node.isLeaf()){return}this.validateStructure(child1);this.validateStructure(child2)};DynamicTree2.prototype.validateMetrics=function(node){if(node==null){return}var child1=node.child1;var child2=node.child2;if(node.isLeaf()){return}this.validateMetrics(child1);this.validateMetrics(child2)};DynamicTree2.prototype.validate=function(){return};DynamicTree2.prototype.getMaxBalance=function(){var maxBalance=0;var node;var it=this.iteratorPool.allocate().preorder(this.m_root);while(node=it.next()){if(node.height<=1){continue}var balance=math_abs$8(node.child2.height-node.child1.height);maxBalance=math_max$6(maxBalance,balance)}this.iteratorPool.release(it);return maxBalance};DynamicTree2.prototype.rebuildBottomUp=function(){var nodes=[];var count=0;var node;var it=this.iteratorPool.allocate().preorder(this.m_root);while(node=it.next()){if(node.height<0){continue}if(node.isLeaf()){node.parent=null;nodes[count]=node;++count}else{this.freeNode(node)}}this.iteratorPool.release(it);while(count>1){var minCost=Infinity;var iMin=-1;var jMin=-1;for(var i=0;i<count;++i){var aabbi=nodes[i].aabb;for(var j=i+1;j<count;++j){var aabbj=nodes[j].aabb;var cost=AABB.combinedPerimeter(aabbi,aabbj);if(cost<minCost){iMin=i;jMin=j;minCost=cost}}}var child1=nodes[iMin];var child2=nodes[jMin];var parent_1=this.allocateNode();parent_1.child1=child1;parent_1.child2=child2;parent_1.height=1+math_max$6(child1.height,child2.height);parent_1.aabb.combine(child1.aabb,child2.aabb);parent_1.parent=null;child1.parent=parent_1;child2.parent=parent_1;nodes[jMin]=nodes[count-1];nodes[iMin]=parent_1;--count}this.m_root=nodes[0]};DynamicTree2.prototype.shiftOrigin=function(newOrigin){var node;var it=this.iteratorPool.allocate().preorder(this.m_root);while(node=it.next()){var aabb=node.aabb;aabb.lowerBound.x-=newOrigin.x;aabb.lowerBound.y-=newOrigin.y;aabb.upperBound.x-=newOrigin.x;aabb.upperBound.y-=newOrigin.y}this.iteratorPool.release(it)};DynamicTree2.prototype.query=function(aabb,queryCallback){var stack=this.stackPool.allocate();stack.push(this.m_root);while(stack.length>0){var node=stack.pop();if(node==null){continue}if(AABB.testOverlap(node.aabb,aabb)){if(node.isLeaf()){var proceed=queryCallback(node.id);if(proceed===false){return}}else{stack.push(node.child1);stack.push(node.child2)}}}this.stackPool.release(stack)};DynamicTree2.prototype.rayCast=function(input2,rayCastCallback){var p1=input2.p1;var p2=input2.p2;var r=Vec2.sub(p2,p1);r.normalize();var v3=Vec2.crossNumVec2(1,r);var abs_v=Vec2.abs(v3);var maxFraction=input2.maxFraction;var segmentAABB=new AABB;var t=Vec2.combine(1-maxFraction,p1,maxFraction,p2);segmentAABB.combinePoints(p1,t);var stack=this.stackPool.allocate();var subInput=this.inputPool.allocate();stack.push(this.m_root);while(stack.length>0){var node=stack.pop();if(node==null){continue}if(AABB.testOverlap(node.aabb,segmentAABB)===false){continue}var c2=node.aabb.getCenter();var h=node.aabb.getExtents();var separation=math_abs$8(Vec2.dot(v3,Vec2.sub(p1,c2)))-Vec2.dot(abs_v,h);if(separation>0){continue}if(node.isLeaf()){subInput.p1=Vec2.clone(input2.p1);subInput.p2=Vec2.clone(input2.p2);subInput.maxFraction=maxFraction;var value=rayCastCallback(subInput,node.id);if(value===0){break}else if(value>0){maxFraction=value;t=Vec2.combine(1-maxFraction,p1,maxFraction,p2);segmentAABB.combinePoints(p1,t)}}else{stack.push(node.child1);stack.push(node.child2)}}this.stackPool.release(stack);this.inputPool.release(subInput)};return DynamicTree2}();var Iterator=function(){function Iterator2(){this.parents=[];this.states=[]}Iterator2.prototype.preorder=function(root){this.parents.length=0;this.parents.push(root);this.states.length=0;this.states.push(0);return this};Iterator2.prototype.next=function(){while(this.parents.length>0){var i=this.parents.length-1;var node=this.parents[i];if(this.states[i]===0){this.states[i]=1;return node}if(this.states[i]===1){this.states[i]=2;if(node.child1){this.parents.push(node.child1);this.states.push(1);return node.child1}}if(this.states[i]===2){this.states[i]=3;if(node.child2){this.parents.push(node.child2);this.states.push(1);return node.child2}}this.parents.pop();this.states.pop()}};Iterator2.prototype.close=function(){this.parents.length=0};return Iterator2}();var math_max$5=Math.max;var math_min$6=Math.min;var BroadPhase=function(){function BroadPhase2(){var _this=this;this.m_tree=new DynamicTree;this.m_moveBuffer=[];this.query=function(aabb,queryCallback){_this.m_tree.query(aabb,queryCallback)};this.queryCallback=function(proxyId){if(proxyId===_this.m_queryProxyId){return true}var proxyIdA=math_min$6(proxyId,_this.m_queryProxyId);var proxyIdB=math_max$5(proxyId,_this.m_queryProxyId);var userDataA=_this.m_tree.getUserData(proxyIdA);var userDataB=_this.m_tree.getUserData(proxyIdB);_this.m_callback(userDataA,userDataB);return true}}BroadPhase2.prototype.getUserData=function(proxyId){return this.m_tree.getUserData(proxyId)};BroadPhase2.prototype.testOverlap=function(proxyIdA,proxyIdB){var aabbA=this.m_tree.getFatAABB(proxyIdA);var aabbB=this.m_tree.getFatAABB(proxyIdB);return AABB.testOverlap(aabbA,aabbB)};BroadPhase2.prototype.getFatAABB=function(proxyId){return this.m_tree.getFatAABB(proxyId)};BroadPhase2.prototype.getProxyCount=function(){return this.m_moveBuffer.length};BroadPhase2.prototype.getTreeHeight=function(){return this.m_tree.getHeight()};BroadPhase2.prototype.getTreeBalance=function(){return this.m_tree.getMaxBalance()};BroadPhase2.prototype.getTreeQuality=function(){return this.m_tree.getAreaRatio()};BroadPhase2.prototype.rayCast=function(input2,rayCastCallback){this.m_tree.rayCast(input2,rayCastCallback)};BroadPhase2.prototype.shiftOrigin=function(newOrigin){this.m_tree.shiftOrigin(newOrigin)};BroadPhase2.prototype.createProxy=function(aabb,userData){var proxyId=this.m_tree.createProxy(aabb,userData);this.bufferMove(proxyId);return proxyId};BroadPhase2.prototype.destroyProxy=function(proxyId){this.unbufferMove(proxyId);this.m_tree.destroyProxy(proxyId)};BroadPhase2.prototype.moveProxy=function(proxyId,aabb,displacement2){var changed=this.m_tree.moveProxy(proxyId,aabb,displacement2);if(changed){this.bufferMove(proxyId)}};BroadPhase2.prototype.touchProxy=function(proxyId){this.bufferMove(proxyId)};BroadPhase2.prototype.bufferMove=function(proxyId){this.m_moveBuffer.push(proxyId)};BroadPhase2.prototype.unbufferMove=function(proxyId){for(var i=0;i<this.m_moveBuffer.length;++i){if(this.m_moveBuffer[i]===proxyId){this.m_moveBuffer[i]=null}}};BroadPhase2.prototype.updatePairs=function(addPairCallback){this.m_callback=addPairCallback;while(this.m_moveBuffer.length>0){this.m_queryProxyId=this.m_moveBuffer.pop();if(this.m_queryProxyId===null){continue}var fatAABB=this.m_tree.getFatAABB(this.m_queryProxyId);this.m_tree.query(fatAABB,this.queryCallback)}};return BroadPhase2}();var math_sin$2=Math.sin;var math_cos$2=Math.cos;var math_sqrt$4=Math.sqrt;function vec2(x2,y){return{x:x2,y:y}}function rotation(angle){return{s:math_sin$2(angle),c:math_cos$2(angle)}}function setVec2(out,x2,y){out.x=x2;out.y=y;return out}function copyVec2(out,w){out.x=w.x;out.y=w.y;return out}function zeroVec2(out){out.x=0;out.y=0;return out}function negVec2(out){out.x=-out.x;out.y=-out.y;return out}function plusVec2(out,w){out.x+=w.x;out.y+=w.y;return out}function addVec2(out,v3,w){out.x=v3.x+w.x;out.y=v3.x+w.y;return out}function minusVec2(out,w){out.x-=w.x;out.y-=w.y;return out}function subVec2(out,v3,w){out.x=v3.x-w.x;out.y=v3.y-w.y;return out}function mulVec2(out,m){out.x*=m;out.y*=m;return out}function scaleVec2(out,m,w){out.x=m*w.x;out.y=m*w.y;return out}function plusScaleVec2(out,m,w){out.x+=m*w.x;out.y+=m*w.y;return out}function minusScaleVec2(out,m,w){out.x-=m*w.x;out.y-=m*w.y;return out}function combine2Vec2(out,am,a2,bm,b2){out.x=am*a2.x+bm*b2.x;out.y=am*a2.y+bm*b2.y;return out}function combine3Vec2(out,am,a2,bm,b2,cm,c2){out.x=am*a2.x+bm*b2.x+cm*c2.x;out.y=am*a2.y+bm*b2.y+cm*c2.y;return out}function normalizeVec2Length(out){var length=math_sqrt$4(out.x*out.x+out.y*out.y);if(length!==0){var invLength=1/length;out.x*=invLength;out.y*=invLength}return length}function normalizeVec2(out){var length=math_sqrt$4(out.x*out.x+out.y*out.y);if(length>0){var invLength=1/length;out.x*=invLength;out.y*=invLength}return out}function crossVec2Num(out,v3,w){var x2=w*v3.y;var y=-w*v3.x;out.x=x2;out.y=y;return out}function crossNumVec2(out,w,v3){var x2=-w*v3.y;var y=w*v3.x;out.x=x2;out.y=y;return out}function crossVec2Vec2(a2,b2){return a2.x*b2.y-a2.y*b2.x}function dotVec2(a2,b2){return a2.x*b2.x+a2.y*b2.y}function lengthSqrVec2(a2){return a2.x*a2.x+a2.y*a2.y}function distVec2(a2,b2){var dx=a2.x-b2.x;var dy=a2.y-b2.y;return math_sqrt$4(dx*dx+dy*dy)}function distSqrVec2(a2,b2){var dx=a2.x-b2.x;var dy=a2.y-b2.y;return dx*dx+dy*dy}function setRotAngle(out,a2){out.c=math_cos$2(a2);out.s=math_sin$2(a2);return out}function rotVec2(out,q,v3){out.x=q.c*v3.x-q.s*v3.y;out.y=q.s*v3.x+q.c*v3.y;return out}function derotVec2(out,q,v3){var x2=q.c*v3.x+q.s*v3.y;var y=-q.s*v3.x+q.c*v3.y;out.x=x2;out.y=y;return out}function rerotVec2(out,before,after,v3){var x0=before.c*v3.x+before.s*v3.y;var y0=-before.s*v3.x+before.c*v3.y;var x2=after.c*x0-after.s*y0;var y=after.s*x0+after.c*y0;out.x=x2;out.y=y;return out}function transform(x2,y,a2){return{p:vec2(x2,y),q:rotation(a2)}}function copyTransform(out,transform2){out.p.x=transform2.p.x;out.p.y=transform2.p.y;out.q.s=transform2.q.s;out.q.c=transform2.q.c;return out}function transformVec2(out,xf2,v3){var x2=xf2.q.c*v3.x-xf2.q.s*v3.y+xf2.p.x;var y=xf2.q.s*v3.x+xf2.q.c*v3.y+xf2.p.y;out.x=x2;out.y=y;return out}function detransformVec2(out,xf2,v3){var px=v3.x-xf2.p.x;var py=v3.y-xf2.p.y;var x2=xf2.q.c*px+xf2.q.s*py;var y=-xf2.q.s*px+xf2.q.c*py;out.x=x2;out.y=y;return out}function retransformVec2(out,from,to,v3){var x0=from.q.c*v3.x-from.q.s*v3.y+from.p.x;var y0=from.q.s*v3.x+from.q.c*v3.y+from.p.y;var px=x0-to.p.x;var py=y0-to.p.y;var x2=to.q.c*px+to.q.s*py;var y=-to.q.s*px+to.q.c*py;out.x=x2;out.y=y;return out}function detransformTransform(out,a2,b2){var c2=a2.q.c*b2.q.c+a2.q.s*b2.q.s;var s2=a2.q.c*b2.q.s-a2.q.s*b2.q.c;var x2=a2.q.c*(b2.p.x-a2.p.x)+a2.q.s*(b2.p.y-a2.p.y);var y=-a2.q.s*(b2.p.x-a2.p.x)+a2.q.c*(b2.p.y-a2.p.y);out.q.c=c2;out.q.s=s2;out.p.x=x2;out.p.y=y;return out}var math_sin$1=Math.sin;var math_cos$1=Math.cos;var math_atan2$1=Math.atan2;var Rot=function(){function Rot2(angle){if(!(this instanceof Rot2)){return new Rot2(angle)}if(typeof angle==="number"){this.setAngle(angle)}else if(typeof angle==="object"){this.setRot(angle)}else{this.setIdentity()}}Rot2.neo=function(angle){var obj=Object.create(Rot2.prototype);obj.setAngle(angle);return obj};Rot2.clone=function(rot){var obj=Object.create(Rot2.prototype);obj.s=rot.s;obj.c=rot.c;return obj};Rot2.identity=function(){var obj=Object.create(Rot2.prototype);obj.s=0;obj.c=1;return obj};Rot2.isValid=function(obj){if(obj===null||typeof obj==="undefined"){return false}return Number.isFinite(obj.s)&&Number.isFinite(obj.c)};Rot2.assert=function(o){};Rot2.prototype.setIdentity=function(){this.s=0;this.c=1};Rot2.prototype.set=function(angle){if(typeof angle==="object"){this.s=angle.s;this.c=angle.c}else{this.s=math_sin$1(angle);this.c=math_cos$1(angle)}};Rot2.prototype.setRot=function(angle){this.s=angle.s;this.c=angle.c};Rot2.prototype.setAngle=function(angle){this.s=math_sin$1(angle);this.c=math_cos$1(angle)};Rot2.prototype.getAngle=function(){return math_atan2$1(this.s,this.c)};Rot2.prototype.getXAxis=function(){return Vec2.neo(this.c,this.s)};Rot2.prototype.getYAxis=function(){return Vec2.neo(-this.s,this.c)};Rot2.mul=function(rot,m){if("c"in m&&"s"in m){var qr=Rot2.identity();qr.s=rot.s*m.c+rot.c*m.s;qr.c=rot.c*m.c-rot.s*m.s;return qr}else if("x"in m&&"y"in m){return Vec2.neo(rot.c*m.x-rot.s*m.y,rot.s*m.x+rot.c*m.y)}};Rot2.mulRot=function(rot,m){var qr=Rot2.identity();qr.s=rot.s*m.c+rot.c*m.s;qr.c=rot.c*m.c-rot.s*m.s;return qr};Rot2.mulVec2=function(rot,m){return Vec2.neo(rot.c*m.x-rot.s*m.y,rot.s*m.x+rot.c*m.y)};Rot2.mulSub=function(rot,v3,w){var x2=rot.c*(v3.x-w.x)-rot.s*(v3.y-w.y);var y=rot.s*(v3.x-w.x)+rot.c*(v3.y-w.y);return Vec2.neo(x2,y)};Rot2.mulT=function(rot,m){if("c"in m&&"s"in m){var qr=Rot2.identity();qr.s=rot.c*m.s-rot.s*m.c;qr.c=rot.c*m.c+rot.s*m.s;return qr}else if("x"in m&&"y"in m){return Vec2.neo(rot.c*m.x+rot.s*m.y,-rot.s*m.x+rot.c*m.y)}};Rot2.mulTRot=function(rot,m){var qr=Rot2.identity();qr.s=rot.c*m.s-rot.s*m.c;qr.c=rot.c*m.c+rot.s*m.s;return qr};Rot2.mulTVec2=function(rot,m){return Vec2.neo(rot.c*m.x+rot.s*m.y,-rot.s*m.x+rot.c*m.y)};return Rot2}();var math_atan2=Math.atan2;var math_PI$5=Math.PI;var temp$7=vec2(0,0);var Sweep=function(){function Sweep2(){this.localCenter=Vec2.zero();this.c=Vec2.zero();this.a=0;this.alpha0=0;this.c0=Vec2.zero();this.a0=0}Sweep2.prototype.recycle=function(){zeroVec2(this.localCenter);zeroVec2(this.c);this.a=0;this.alpha0=0;zeroVec2(this.c0);this.a0=0};Sweep2.prototype.setTransform=function(xf2){transformVec2(temp$7,xf2,this.localCenter);copyVec2(this.c,temp$7);copyVec2(this.c0,temp$7);this.a=this.a0=math_atan2(xf2.q.s,xf2.q.c)};Sweep2.prototype.setLocalCenter=function(localCenter2,xf2){copyVec2(this.localCenter,localCenter2);transformVec2(temp$7,xf2,this.localCenter);copyVec2(this.c,temp$7);copyVec2(this.c0,temp$7)};Sweep2.prototype.getTransform=function(xf2,beta){if(beta===void 0){beta=0}setRotAngle(xf2.q,(1-beta)*this.a0+beta*this.a);combine2Vec2(xf2.p,1-beta,this.c0,beta,this.c);minusVec2(xf2.p,rotVec2(temp$7,xf2.q,this.localCenter))};Sweep2.prototype.advance=function(alpha){var beta=(alpha-this.alpha0)/(1-this.alpha0);combine2Vec2(this.c0,beta,this.c,1-beta,this.c0);this.a0=beta*this.a+(1-beta)*this.a0;this.alpha0=alpha};Sweep2.prototype.forward=function(){this.a0=this.a;copyVec2(this.c0,this.c)};Sweep2.prototype.normalize=function(){var a0=mod(this.a0,-math_PI$5,+math_PI$5);this.a-=this.a0-a0;this.a0=a0};Sweep2.prototype.set=function(that){copyVec2(this.localCenter,that.localCenter);copyVec2(this.c,that.c);this.a=that.a;this.alpha0=that.alpha0;copyVec2(this.c0,that.c0);this.a0=that.a0};return Sweep2}();var Transform=function(){function Transform2(position,rotation2){if(!(this instanceof Transform2)){return new Transform2(position,rotation2)}this.p=Vec2.zero();this.q=Rot.identity();if(typeof position!=="undefined"){this.p.setVec2(position)}if(typeof rotation2!=="undefined"){this.q.setAngle(rotation2)}}Transform2.clone=function(xf2){var obj=Object.create(Transform2.prototype);obj.p=Vec2.clone(xf2.p);obj.q=Rot.clone(xf2.q);return obj};Transform2.neo=function(position,rotation2){var obj=Object.create(Transform2.prototype);obj.p=Vec2.clone(position);obj.q=Rot.clone(rotation2);return obj};Transform2.identity=function(){var obj=Object.create(Transform2.prototype);obj.p=Vec2.zero();obj.q=Rot.identity();return obj};Transform2.prototype.setIdentity=function(){this.p.setZero();this.q.setIdentity()};Transform2.prototype.set=function(a2,b2){if(typeof b2==="undefined"){this.p.set(a2.p);this.q.set(a2.q)}else{this.p.set(a2);this.q.set(b2)}};Transform2.prototype.setNum=function(position,rotation2){this.p.setVec2(position);this.q.setAngle(rotation2)};Transform2.prototype.setTransform=function(xf2){this.p.setVec2(xf2.p);this.q.setRot(xf2.q)};Transform2.isValid=function(obj){if(obj===null||typeof obj==="undefined"){return false}return Vec2.isValid(obj.p)&&Rot.isValid(obj.q)};Transform2.assert=function(o){};Transform2.mul=function(a2,b2){if(Array.isArray(b2)){var arr=[];for(var i=0;i<b2.length;i++){arr[i]=Transform2.mul(a2,b2[i])}return arr}else if("x"in b2&&"y"in b2){return Transform2.mulVec2(a2,b2)}else if("p"in b2&&"q"in b2){return Transform2.mulXf(a2,b2)}};Transform2.mulAll=function(a2,b2){var arr=[];for(var i=0;i<b2.length;i++){arr[i]=Transform2.mul(a2,b2[i])}return arr};Transform2.mulFn=function(a2){return function(b2){return Transform2.mul(a2,b2)}};Transform2.mulVec2=function(a2,b2){var x2=a2.q.c*b2.x-a2.q.s*b2.y+a2.p.x;var y=a2.q.s*b2.x+a2.q.c*b2.y+a2.p.y;return Vec2.neo(x2,y)};Transform2.mulXf=function(a2,b2){var xf2=Transform2.identity();xf2.q=Rot.mulRot(a2.q,b2.q);xf2.p=Vec2.add(Rot.mulVec2(a2.q,b2.p),a2.p);return xf2};Transform2.mulT=function(a2,b2){if("x"in b2&&"y"in b2){return Transform2.mulTVec2(a2,b2)}else if("p"in b2&&"q"in b2){return Transform2.mulTXf(a2,b2)}};Transform2.mulTVec2=function(a2,b2){var px=b2.x-a2.p.x;var py=b2.y-a2.p.y;var x2=a2.q.c*px+a2.q.s*py;var y=-a2.q.s*px+a2.q.c*py;return Vec2.neo(x2,y)};Transform2.mulTXf=function(a2,b2){var xf2=Transform2.identity();xf2.q.setRot(Rot.mulTRot(a2.q,b2.q));xf2.p.setVec2(Rot.mulTVec2(a2.q,Vec2.sub(b2.p,a2.p)));return xf2};return Transform2}();var Velocity=function(){function Velocity2(){this.v=Vec2.zero();this.w=0}return Velocity2}();var math_sin=Math.sin;var math_cos=Math.cos;var Position=function(){function Position2(){this.c=Vec2.zero();this.a=0}Position2.prototype.getTransform=function(xf2,p){xf2.q.c=math_cos(this.a);xf2.q.s=math_sin(this.a);xf2.p.x=this.c.x-(xf2.q.c*p.x-xf2.q.s*p.y);xf2.p.y=this.c.y-(xf2.q.s*p.x+xf2.q.c*p.y);return xf2};return Position2}();function getTransform(xf2,p,c2,a2){xf2.q.c=math_cos(a2);xf2.q.s=math_sin(a2);xf2.p.x=c2.x-(xf2.q.c*p.x-xf2.q.s*p.y);xf2.p.y=c2.y-(xf2.q.s*p.x+xf2.q.c*p.y);return xf2}var Shape=function(){function Shape2(){this.style={};this.appData={}}Shape2.isValid=function(obj){if(obj===null||typeof obj==="undefined"){return false}return typeof obj.m_type==="string"&&typeof obj.m_radius==="number"};return Shape2}();var synchronize_aabb1=new AABB;var synchronize_aabb2=new AABB;var displacement=vec2(0,0);var FixtureDefDefault={userData:null,friction:.2,restitution:0,density:0,isSensor:false,filterGroupIndex:0,filterCategoryBits:1,filterMaskBits:65535};var FixtureProxy=function(){function FixtureProxy2(fixture,childIndex){this.aabb=new AABB;this.fixture=fixture;this.childIndex=childIndex}return FixtureProxy2}();var Fixture=function(){function Fixture2(body,shape,def){this.style={};this.appData={};if(shape.shape){def=shape;shape=shape.shape}else if(typeof def==="number"){def={density:def}}def=options(def,FixtureDefDefault);this.m_body=body;this.m_friction=def.friction;this.m_restitution=def.restitution;this.m_density=def.density;this.m_isSensor=def.isSensor;this.m_filterGroupIndex=def.filterGroupIndex;this.m_filterCategoryBits=def.filterCategoryBits;this.m_filterMaskBits=def.filterMaskBits;this.m_shape=shape;this.m_next=null;this.m_proxies=[];this.m_proxyCount=0;var childCount=this.m_shape.getChildCount();for(var i=0;i<childCount;++i){this.m_proxies[i]=new FixtureProxy(this,i)}this.m_userData=def.userData;if(typeof def.style==="object"&&def.style!==null){this.style=def.style}}Fixture2.prototype._reset=function(){var body=this.getBody();var broadPhase=body.m_world.m_broadPhase;this.destroyProxies(broadPhase);if(this.m_shape._reset){this.m_shape._reset()}var childCount=this.m_shape.getChildCount();for(var i=0;i<childCount;++i){this.m_proxies[i]=new FixtureProxy(this,i)}this.createProxies(broadPhase,body.m_xf);body.resetMassData()};Fixture2.prototype._serialize=function(){return{friction:this.m_friction,restitution:this.m_restitution,density:this.m_density,isSensor:this.m_isSensor,filterGroupIndex:this.m_filterGroupIndex,filterCategoryBits:this.m_filterCategoryBits,filterMaskBits:this.m_filterMaskBits,shape:this.m_shape}};Fixture2._deserialize=function(data,body,restore){var shape=restore(Shape,data.shape);var fixture=shape&&new Fixture2(body,shape,data);return fixture};Fixture2.prototype.getType=function(){return this.m_shape.m_type};Fixture2.prototype.getShape=function(){return this.m_shape};Fixture2.prototype.isSensor=function(){return this.m_isSensor};Fixture2.prototype.setSensor=function(sensor){if(sensor!=this.m_isSensor){this.m_body.setAwake(true);this.m_isSensor=sensor}};Fixture2.prototype.getUserData=function(){return this.m_userData};Fixture2.prototype.setUserData=function(data){this.m_userData=data};Fixture2.prototype.getBody=function(){return this.m_body};Fixture2.prototype.getNext=function(){return this.m_next};Fixture2.prototype.getDensity=function(){return this.m_density};Fixture2.prototype.setDensity=function(density){this.m_density=density};Fixture2.prototype.getFriction=function(){return this.m_friction};Fixture2.prototype.setFriction=function(friction){this.m_friction=friction};Fixture2.prototype.getRestitution=function(){return this.m_restitution};Fixture2.prototype.setRestitution=function(restitution){this.m_restitution=restitution};Fixture2.prototype.testPoint=function(p){return this.m_shape.testPoint(this.m_body.getTransform(),p)};Fixture2.prototype.rayCast=function(output2,input2,childIndex){return this.m_shape.rayCast(output2,input2,this.m_body.getTransform(),childIndex)};Fixture2.prototype.getMassData=function(massData){this.m_shape.computeMass(massData,this.m_density)};Fixture2.prototype.getAABB=function(childIndex){return this.m_proxies[childIndex].aabb};Fixture2.prototype.createProxies=function(broadPhase,xf2){this.m_proxyCount=this.m_shape.getChildCount();for(var i=0;i<this.m_proxyCount;++i){var proxy=this.m_proxies[i];this.m_shape.computeAABB(proxy.aabb,xf2,i);proxy.proxyId=broadPhase.createProxy(proxy.aabb,proxy)}};Fixture2.prototype.destroyProxies=function(broadPhase){for(var i=0;i<this.m_proxyCount;++i){var proxy=this.m_proxies[i];broadPhase.destroyProxy(proxy.proxyId);proxy.proxyId=null}this.m_proxyCount=0};Fixture2.prototype.synchronize=function(broadPhase,xf1,xf2){for(var i=0;i<this.m_proxyCount;++i){var proxy=this.m_proxies[i];this.m_shape.computeAABB(synchronize_aabb1,xf1,proxy.childIndex);this.m_shape.computeAABB(synchronize_aabb2,xf2,proxy.childIndex);proxy.aabb.combine(synchronize_aabb1,synchronize_aabb2);subVec2(displacement,xf2.p,xf1.p);broadPhase.moveProxy(proxy.proxyId,proxy.aabb,displacement)}};Fixture2.prototype.setFilterData=function(filter){this.m_filterGroupIndex=filter.groupIndex;this.m_filterCategoryBits=filter.categoryBits;this.m_filterMaskBits=filter.maskBits;this.refilter()};Fixture2.prototype.getFilterGroupIndex=function(){return this.m_filterGroupIndex};Fixture2.prototype.setFilterGroupIndex=function(groupIndex){this.m_filterGroupIndex=groupIndex;this.refilter()};Fixture2.prototype.getFilterCategoryBits=function(){return this.m_filterCategoryBits};Fixture2.prototype.setFilterCategoryBits=function(categoryBits){this.m_filterCategoryBits=categoryBits;this.refilter()};Fixture2.prototype.getFilterMaskBits=function(){return this.m_filterMaskBits};Fixture2.prototype.setFilterMaskBits=function(maskBits){this.m_filterMaskBits=maskBits;this.refilter()};Fixture2.prototype.refilter=function(){if(this.m_body==null){return}var edge=this.m_body.getContactList();while(edge){var contact=edge.contact;var fixtureA=contact.getFixtureA();var fixtureB=contact.getFixtureB();if(fixtureA==this||fixtureB==this){contact.flagForFiltering()}edge=edge.next}var world=this.m_body.getWorld();if(world==null){return}var broadPhase=world.m_broadPhase;for(var i=0;i<this.m_proxyCount;++i){broadPhase.touchProxy(this.m_proxies[i].proxyId)}};Fixture2.prototype.shouldCollide=function(that){if(that.m_filterGroupIndex===this.m_filterGroupIndex&&that.m_filterGroupIndex!==0){return that.m_filterGroupIndex>0}var collideA=(that.m_filterMaskBits&this.m_filterCategoryBits)!==0;var collideB=(that.m_filterCategoryBits&this.m_filterMaskBits)!==0;var collide=collideA&&collideB;return collide};return Fixture2}();var STATIC="static";var KINEMATIC="kinematic";var DYNAMIC="dynamic";var oldCenter=vec2(0,0);var localCenter=vec2(0,0);var shift=vec2(0,0);var temp$6=vec2(0,0);var xf$2=transform(0,0,0);var BodyDefDefault={type:STATIC,position:Vec2.zero(),angle:0,linearVelocity:Vec2.zero(),angularVelocity:0,linearDamping:0,angularDamping:0,fixedRotation:false,bullet:false,gravityScale:1,allowSleep:true,awake:true,active:true,userData:null};var Body=function(){function Body2(world,def){this.style={};this.appData={};def=options(def,BodyDefDefault);this.m_world=world;this.m_awakeFlag=def.awake;this.m_autoSleepFlag=def.allowSleep;this.m_bulletFlag=def.bullet;this.m_fixedRotationFlag=def.fixedRotation;this.m_activeFlag=def.active;this.m_islandFlag=false;this.m_toiFlag=false;this.m_userData=def.userData;this.m_type=def.type;if(this.m_type==DYNAMIC){this.m_mass=1;this.m_invMass=1}else{this.m_mass=0;this.m_invMass=0}this.m_I=0;this.m_invI=0;this.m_xf=Transform.identity();this.m_xf.p.setVec2(def.position);this.m_xf.q.setAngle(def.angle);this.m_sweep=new Sweep;this.m_sweep.setTransform(this.m_xf);this.c_velocity=new Velocity;this.c_position=new Position;this.m_force=Vec2.zero();this.m_torque=0;this.m_linearVelocity=Vec2.clone(def.linearVelocity);this.m_angularVelocity=def.angularVelocity;this.m_linearDamping=def.linearDamping;this.m_angularDamping=def.angularDamping;this.m_gravityScale=def.gravityScale;this.m_sleepTime=0;this.m_jointList=null;this.m_contactList=null;this.m_fixtureList=null;this.m_prev=null;this.m_next=null;this.m_destroyed=false;if(typeof def.style==="object"&&def.style!==null){this.style=def.style}}Body2.prototype._serialize=function(){var fixtures=[];for(var f=this.m_fixtureList;f;f=f.m_next){fixtures.push(f)}return{type:this.m_type,bullet:this.m_bulletFlag,position:this.m_xf.p,angle:this.m_xf.q.getAngle(),linearVelocity:this.m_linearVelocity,angularVelocity:this.m_angularVelocity,fixtures:fixtures}};Body2._deserialize=function(data,world,restore){var body=new Body2(world,data);if(data.fixtures){for(var i=data.fixtures.length-1;i>=0;i--){var fixture=restore(Fixture,data.fixtures[i],body);body._addFixture(fixture)}}return body};Body2.prototype.isWorldLocked=function(){return this.m_world&&this.m_world.isLocked()?true:false};Body2.prototype.getWorld=function(){return this.m_world};Body2.prototype.getNext=function(){return this.m_next};Body2.prototype.setUserData=function(data){this.m_userData=data};Body2.prototype.getUserData=function(){return this.m_userData};Body2.prototype.getFixtureList=function(){return this.m_fixtureList};Body2.prototype.getJointList=function(){return this.m_jointList};Body2.prototype.getContactList=function(){return this.m_contactList};Body2.prototype.isStatic=function(){return this.m_type==STATIC};Body2.prototype.isDynamic=function(){return this.m_type==DYNAMIC};Body2.prototype.isKinematic=function(){return this.m_type==KINEMATIC};Body2.prototype.setStatic=function(){this.setType(STATIC);return this};Body2.prototype.setDynamic=function(){this.setType(DYNAMIC);return this};Body2.prototype.setKinematic=function(){this.setType(KINEMATIC);return this};Body2.prototype.getType=function(){return this.m_type};Body2.prototype.setType=function(type){if(this.isWorldLocked()==true){return}if(this.m_type==type){return}this.m_type=type;this.resetMassData();if(this.m_type==STATIC){this.m_linearVelocity.setZero();this.m_angularVelocity=0;this.m_sweep.forward();this.synchronizeFixtures()}this.setAwake(true);this.m_force.setZero();this.m_torque=0;var ce=this.m_contactList;while(ce){var ce0=ce;ce=ce.next;this.m_world.destroyContact(ce0.contact)}this.m_contactList=null;var broadPhase=this.m_world.m_broadPhase;for(var f=this.m_fixtureList;f;f=f.m_next){for(var i=0;i<f.m_proxyCount;++i){broadPhase.touchProxy(f.m_proxies[i].proxyId)}}};Body2.prototype.isBullet=function(){return this.m_bulletFlag};Body2.prototype.setBullet=function(flag){this.m_bulletFlag=!!flag};Body2.prototype.isSleepingAllowed=function(){return this.m_autoSleepFlag};Body2.prototype.setSleepingAllowed=function(flag){this.m_autoSleepFlag=!!flag;if(this.m_autoSleepFlag==false){this.setAwake(true)}};Body2.prototype.isAwake=function(){return this.m_awakeFlag};Body2.prototype.setAwake=function(flag){if(flag){this.m_awakeFlag=true;this.m_sleepTime=0}else{this.m_awakeFlag=false;this.m_sleepTime=0;this.m_linearVelocity.setZero();this.m_angularVelocity=0;this.m_force.setZero();this.m_torque=0}};Body2.prototype.isActive=function(){return this.m_activeFlag};Body2.prototype.setActive=function(flag){if(flag==this.m_activeFlag){return}this.m_activeFlag=!!flag;if(this.m_activeFlag){var broadPhase=this.m_world.m_broadPhase;for(var f=this.m_fixtureList;f;f=f.m_next){f.createProxies(broadPhase,this.m_xf)}this.m_world.m_newFixture=true}else{var broadPhase=this.m_world.m_broadPhase;for(var f=this.m_fixtureList;f;f=f.m_next){f.destroyProxies(broadPhase)}var ce=this.m_contactList;while(ce){var ce0=ce;ce=ce.next;this.m_world.destroyContact(ce0.contact)}this.m_contactList=null}};Body2.prototype.isFixedRotation=function(){return this.m_fixedRotationFlag};Body2.prototype.setFixedRotation=function(flag){if(this.m_fixedRotationFlag==flag){return}this.m_fixedRotationFlag=!!flag;this.m_angularVelocity=0;this.resetMassData()};Body2.prototype.getTransform=function(){return this.m_xf};Body2.prototype.setTransform=function(a2,b2){if(this.isWorldLocked()==true){return}if(typeof b2==="number"){this.m_xf.setNum(a2,b2)}else{this.m_xf.setTransform(a2)}this.m_sweep.setTransform(this.m_xf);var broadPhase=this.m_world.m_broadPhase;for(var f=this.m_fixtureList;f;f=f.m_next){f.synchronize(broadPhase,this.m_xf,this.m_xf)}this.setAwake(true)};Body2.prototype.synchronizeTransform=function(){this.m_sweep.getTransform(this.m_xf,1)};Body2.prototype.synchronizeFixtures=function(){this.m_sweep.getTransform(xf$2,0);var broadPhase=this.m_world.m_broadPhase;for(var f=this.m_fixtureList;f;f=f.m_next){f.synchronize(broadPhase,xf$2,this.m_xf)}};Body2.prototype.advance=function(alpha){this.m_sweep.advance(alpha);copyVec2(this.m_sweep.c,this.m_sweep.c0);this.m_sweep.a=this.m_sweep.a0;this.m_sweep.getTransform(this.m_xf,1)};Body2.prototype.getPosition=function(){return this.m_xf.p};Body2.prototype.setPosition=function(p){this.setTransform(p,this.m_sweep.a)};Body2.prototype.getAngle=function(){return this.m_sweep.a};Body2.prototype.setAngle=function(angle){this.setTransform(this.m_xf.p,angle)};Body2.prototype.getWorldCenter=function(){return this.m_sweep.c};Body2.prototype.getLocalCenter=function(){return this.m_sweep.localCenter};Body2.prototype.getLinearVelocity=function(){return this.m_linearVelocity};Body2.prototype.getLinearVelocityFromWorldPoint=function(worldPoint){var localCenter2=Vec2.sub(worldPoint,this.m_sweep.c);return Vec2.add(this.m_linearVelocity,Vec2.crossNumVec2(this.m_angularVelocity,localCenter2))};Body2.prototype.getLinearVelocityFromLocalPoint=function(localPoint){return this.getLinearVelocityFromWorldPoint(this.getWorldPoint(localPoint))};Body2.prototype.setLinearVelocity=function(v3){if(this.m_type==STATIC){return}if(Vec2.dot(v3,v3)>0){this.setAwake(true)}this.m_linearVelocity.setVec2(v3)};Body2.prototype.getAngularVelocity=function(){return this.m_angularVelocity};Body2.prototype.setAngularVelocity=function(w){if(this.m_type==STATIC){return}if(w*w>0){this.setAwake(true)}this.m_angularVelocity=w};Body2.prototype.getLinearDamping=function(){return this.m_linearDamping};Body2.prototype.setLinearDamping=function(linearDamping){this.m_linearDamping=linearDamping};Body2.prototype.getAngularDamping=function(){return this.m_angularDamping};Body2.prototype.setAngularDamping=function(angularDamping){this.m_angularDamping=angularDamping};Body2.prototype.getGravityScale=function(){return this.m_gravityScale};Body2.prototype.setGravityScale=function(scale){this.m_gravityScale=scale};Body2.prototype.getMass=function(){return this.m_mass};Body2.prototype.getInertia=function(){return this.m_I+this.m_mass*Vec2.dot(this.m_sweep.localCenter,this.m_sweep.localCenter)};Body2.prototype.getMassData=function(data){data.mass=this.m_mass;data.I=this.getInertia();copyVec2(data.center,this.m_sweep.localCenter)};Body2.prototype.resetMassData=function(){this.m_mass=0;this.m_invMass=0;this.m_I=0;this.m_invI=0;zeroVec2(this.m_sweep.localCenter);if(this.isStatic()||this.isKinematic()){copyVec2(this.m_sweep.c0,this.m_xf.p);copyVec2(this.m_sweep.c,this.m_xf.p);this.m_sweep.a0=this.m_sweep.a;return}zeroVec2(localCenter);for(var f=this.m_fixtureList;f;f=f.m_next){if(f.m_density==0){continue}var massData={mass:0,center:vec2(0,0),I:0};f.getMassData(massData);this.m_mass+=massData.mass;plusScaleVec2(localCenter,massData.mass,massData.center);this.m_I+=massData.I}if(this.m_mass>0){this.m_invMass=1/this.m_mass;scaleVec2(localCenter,this.m_invMass,localCenter)}else{this.m_mass=1;this.m_invMass=1}if(this.m_I>0&&this.m_fixedRotationFlag==false){this.m_I-=this.m_mass*dotVec2(localCenter,localCenter);this.m_invI=1/this.m_I}else{this.m_I=0;this.m_invI=0}copyVec2(oldCenter,this.m_sweep.c);this.m_sweep.setLocalCenter(localCenter,this.m_xf);subVec2(shift,this.m_sweep.c,oldCenter);crossNumVec2(temp$6,this.m_angularVelocity,shift);plusVec2(this.m_linearVelocity,temp$6)};Body2.prototype.setMassData=function(massData){if(this.isWorldLocked()==true){return}if(this.m_type!=DYNAMIC){return}this.m_invMass=0;this.m_I=0;this.m_invI=0;this.m_mass=massData.mass;if(this.m_mass<=0){this.m_mass=1}this.m_invMass=1/this.m_mass;if(massData.I>0&&this.m_fixedRotationFlag==false){this.m_I=massData.I-this.m_mass*dotVec2(massData.center,massData.center);this.m_invI=1/this.m_I}copyVec2(oldCenter,this.m_sweep.c);this.m_sweep.setLocalCenter(massData.center,this.m_xf);subVec2(shift,this.m_sweep.c,oldCenter);crossNumVec2(temp$6,this.m_angularVelocity,shift);plusVec2(this.m_linearVelocity,temp$6)};Body2.prototype.applyForce=function(force,point2,wake){if(wake===void 0){wake=true}if(this.m_type!=DYNAMIC){return}if(wake&&this.m_awakeFlag==false){this.setAwake(true)}if(this.m_awakeFlag){this.m_force.add(force);this.m_torque+=Vec2.crossVec2Vec2(Vec2.sub(point2,this.m_sweep.c),force)}};Body2.prototype.applyForceToCenter=function(force,wake){if(wake===void 0){wake=true}if(this.m_type!=DYNAMIC){return}if(wake&&this.m_awakeFlag==false){this.setAwake(true)}if(this.m_awakeFlag){this.m_force.add(force)}};Body2.prototype.applyTorque=function(torque,wake){if(wake===void 0){wake=true}if(this.m_type!=DYNAMIC){return}if(wake&&this.m_awakeFlag==false){this.setAwake(true)}if(this.m_awakeFlag){this.m_torque+=torque}};Body2.prototype.applyLinearImpulse=function(impulse,point2,wake){if(wake===void 0){wake=true}if(this.m_type!=DYNAMIC){return}if(wake&&this.m_awakeFlag==false){this.setAwake(true)}if(this.m_awakeFlag){this.m_linearVelocity.addMul(this.m_invMass,impulse);this.m_angularVelocity+=this.m_invI*Vec2.crossVec2Vec2(Vec2.sub(point2,this.m_sweep.c),impulse)}};Body2.prototype.applyAngularImpulse=function(impulse,wake){if(wake===void 0){wake=true}if(this.m_type!=DYNAMIC){return}if(wake&&this.m_awakeFlag==false){this.setAwake(true)}if(this.m_awakeFlag){this.m_angularVelocity+=this.m_invI*impulse}};Body2.prototype.shouldCollide=function(that){if(this.m_type!=DYNAMIC&&that.m_type!=DYNAMIC){return false}for(var jn=this.m_jointList;jn;jn=jn.next){if(jn.other==that){if(jn.joint.m_collideConnected==false){return false}}}return true};Body2.prototype._addFixture=function(fixture){if(this.isWorldLocked()==true){return null}if(this.m_activeFlag){var broadPhase=this.m_world.m_broadPhase;fixture.createProxies(broadPhase,this.m_xf)}fixture.m_next=this.m_fixtureList;this.m_fixtureList=fixture;if(fixture.m_density>0){this.resetMassData()}this.m_world.m_newFixture=true;return fixture};Body2.prototype.createFixture=function(shape,fixdef){if(this.isWorldLocked()==true){return null}var fixture=new Fixture(this,shape,fixdef);this._addFixture(fixture);return fixture};Body2.prototype.destroyFixture=function(fixture){if(this.isWorldLocked()==true){return}if(this.m_fixtureList===fixture){this.m_fixtureList=fixture.m_next}else{var node=this.m_fixtureList;while(node!=null){if(node.m_next===fixture){node.m_next=fixture.m_next;break}node=node.m_next}}var edge=this.m_contactList;while(edge){var c2=edge.contact;edge=edge.next;var fixtureA=c2.getFixtureA();var fixtureB=c2.getFixtureB();if(fixture==fixtureA||fixture==fixtureB){this.m_world.destroyContact(c2)}}if(this.m_activeFlag){var broadPhase=this.m_world.m_broadPhase;fixture.destroyProxies(broadPhase)}fixture.m_body=null;fixture.m_next=null;this.m_world.publish("remove-fixture",fixture);this.resetMassData()};Body2.prototype.getWorldPoint=function(localPoint){return Transform.mulVec2(this.m_xf,localPoint)};Body2.prototype.getWorldVector=function(localVector){return Rot.mulVec2(this.m_xf.q,localVector)};Body2.prototype.getLocalPoint=function(worldPoint){return Transform.mulTVec2(this.m_xf,worldPoint)};Body2.prototype.getLocalVector=function(worldVector){return Rot.mulTVec2(this.m_xf.q,worldVector)};Body2.STATIC="static";Body2.KINEMATIC="kinematic";Body2.DYNAMIC="dynamic";return Body2}();var JointEdge=function(){function JointEdge2(){this.other=null;this.joint=null;this.prev=null;this.next=null}return JointEdge2}();var Joint=function(){function Joint2(def,bodyA,bodyB){this.m_type="unknown-joint";this.m_prev=null;this.m_next=null;this.m_edgeA=new JointEdge;this.m_edgeB=new JointEdge;this.m_islandFlag=false;this.style={};this.appData={};bodyA="bodyA"in def?def.bodyA:bodyA;bodyB="bodyB"in def?def.bodyB:bodyB;this.m_bodyA=bodyA;this.m_bodyB=bodyB;this.m_collideConnected=!!def.collideConnected;this.m_userData=def.userData;if(typeof def.style==="object"&&def.style!==null){this.style=def.style}}Joint2.prototype.isActive=function(){return this.m_bodyA.isActive()&&this.m_bodyB.isActive()};Joint2.prototype.getType=function(){return this.m_type};Joint2.prototype.getBodyA=function(){return this.m_bodyA};Joint2.prototype.getBodyB=function(){return this.m_bodyB};Joint2.prototype.getNext=function(){return this.m_next};Joint2.prototype.getUserData=function(){return this.m_userData};Joint2.prototype.setUserData=function(data){this.m_userData=data};Joint2.prototype.getCollideConnected=function(){return this.m_collideConnected};Joint2.prototype.shiftOrigin=function(newOrigin){};Joint2.prototype._resetAnchors=function(def){return this._reset(def)};return Joint2}();var stats={gjkCalls:0,gjkIters:0,gjkMaxIters:0,toiTime:0,toiMaxTime:0,toiCalls:0,toiIters:0,toiMaxIters:0,toiRootIters:0,toiMaxRootIters:0,toString:function(newline){newline=typeof newline==="string"?newline:"\n";var string="";for(var name_1 in this){if(typeof this[name_1]!=="function"&&typeof this[name_1]!=="object"){string+=name_1+": "+this[name_1]+newline}}return string}};var now=function(){return Date.now()};var diff=function(time){return Date.now()-time};const Timer={now:now,diff:diff};var math_max$4=Math.max;var temp$5=vec2(0,0);var normal$4=vec2(0,0);var e12=vec2(0,0);var e13=vec2(0,0);var e23=vec2(0,0);var temp1=vec2(0,0);var temp2=vec2(0,0);stats.gjkCalls=0;stats.gjkIters=0;stats.gjkMaxIters=0;var DistanceInput=function(){function DistanceInput2(){this.proxyA=new DistanceProxy;this.proxyB=new DistanceProxy;this.transformA=Transform.identity();this.transformB=Transform.identity();this.useRadii=false}DistanceInput2.prototype.recycle=function(){this.proxyA.recycle();this.proxyB.recycle();this.transformA.setIdentity();this.transformB.setIdentity();this.useRadii=false};return DistanceInput2}();var DistanceOutput=function(){function DistanceOutput2(){this.pointA=vec2(0,0);this.pointB=vec2(0,0);this.distance=0;this.iterations=0}DistanceOutput2.prototype.recycle=function(){zeroVec2(this.pointA);zeroVec2(this.pointB);this.distance=0;this.iterations=0};return DistanceOutput2}();var SimplexCache=function(){function SimplexCache2(){this.metric=0;this.indexA=[];this.indexB=[];this.count=0}SimplexCache2.prototype.recycle=function(){this.metric=0;this.indexA.length=0;this.indexB.length=0;this.count=0};return SimplexCache2}();var Distance=function(output2,cache2,input2){++stats.gjkCalls;var proxyA=input2.proxyA;var proxyB=input2.proxyB;var xfA2=input2.transformA;var xfB2=input2.transformB;simplex.recycle();simplex.readCache(cache2,proxyA,xfA2,proxyB,xfB2);var vertices=simplex.m_v;var k_maxIters=SettingsInternal.maxDistanceIterations;var saveA=[];var saveB=[];var saveCount=0;var iter=0;while(iter<k_maxIters){saveCount=simplex.m_count;for(var i=0;i<saveCount;++i){saveA[i]=vertices[i].indexA;saveB[i]=vertices[i].indexB}simplex.solve();if(simplex.m_count===3){break}var d2=simplex.getSearchDirection();if(lengthSqrVec2(d2)<EPSILON*EPSILON){break}var vertex=vertices[simplex.m_count];vertex.indexA=proxyA.getSupport(derotVec2(temp$5,xfA2.q,scaleVec2(temp$5,-1,d2)));transformVec2(vertex.wA,xfA2,proxyA.getVertex(vertex.indexA));vertex.indexB=proxyB.getSupport(derotVec2(temp$5,xfB2.q,d2));transformVec2(vertex.wB,xfB2,proxyB.getVertex(vertex.indexB));subVec2(vertex.w,vertex.wB,vertex.wA);++iter;++stats.gjkIters;var duplicate=false;for(var i=0;i<saveCount;++i){if(vertex.indexA===saveA[i]&&vertex.indexB===saveB[i]){duplicate=true;break}}if(duplicate){break}++simplex.m_count}stats.gjkMaxIters=math_max$4(stats.gjkMaxIters,iter);simplex.getWitnessPoints(output2.pointA,output2.pointB);output2.distance=distVec2(output2.pointA,output2.pointB);output2.iterations=iter;simplex.writeCache(cache2);if(input2.useRadii){var rA2=proxyA.m_radius;var rB2=proxyB.m_radius;if(output2.distance>rA2+rB2&&output2.distance>EPSILON){output2.distance-=rA2+rB2;subVec2(normal$4,output2.pointB,output2.pointA);normalizeVec2(normal$4);plusScaleVec2(output2.pointA,rA2,normal$4);minusScaleVec2(output2.pointB,rB2,normal$4)}else{var p=subVec2(temp$5,output2.pointA,output2.pointB);copyVec2(output2.pointA,p);copyVec2(output2.pointB,p);output2.distance=0}}};var DistanceProxy=function(){function DistanceProxy2(){this.m_vertices=[];this.m_count=0;this.m_radius=0}DistanceProxy2.prototype.recycle=function(){this.m_vertices.length=0;this.m_count=0;this.m_radius=0};DistanceProxy2.prototype.getVertexCount=function(){return this.m_count};DistanceProxy2.prototype.getVertex=function(index){return this.m_vertices[index]};DistanceProxy2.prototype.getSupport=function(d2){var bestIndex=-1;var bestValue=-Infinity;for(var i=0;i<this.m_count;++i){var value=dotVec2(this.m_vertices[i],d2);if(value>bestValue){bestIndex=i;bestValue=value}}return bestIndex};DistanceProxy2.prototype.getSupportVertex=function(d2){return this.m_vertices[this.getSupport(d2)]};DistanceProxy2.prototype.set=function(shape,index){shape.computeDistanceProxy(this,index)};DistanceProxy2.prototype.setVertices=function(vertices,count,radius){this.m_vertices=vertices;this.m_count=count;this.m_radius=radius};return DistanceProxy2}();var SimplexVertex=function(){function SimplexVertex2(){this.wA=vec2(0,0);this.indexA=0;this.wB=vec2(0,0);this.indexB=0;this.w=vec2(0,0);this.a=0}SimplexVertex2.prototype.recycle=function(){this.indexA=0;this.indexB=0;zeroVec2(this.wA);zeroVec2(this.wB);zeroVec2(this.w);this.a=0};SimplexVertex2.prototype.set=function(v3){this.indexA=v3.indexA;this.indexB=v3.indexB;copyVec2(this.wA,v3.wA);copyVec2(this.wB,v3.wB);copyVec2(this.w,v3.w);this.a=v3.a};return SimplexVertex2}();var searchDirection_reuse=vec2(0,0);var closestPoint_reuse=vec2(0,0);var Simplex=function(){function Simplex2(){this.m_v1=new SimplexVertex;this.m_v2=new SimplexVertex;this.m_v3=new SimplexVertex;this.m_v=[this.m_v1,this.m_v2,this.m_v3]}Simplex2.prototype.recycle=function(){this.m_v1.recycle();this.m_v2.recycle();this.m_v3.recycle();this.m_count=0};Simplex2.prototype.toString=function(){if(this.m_count===3){return["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y,this.m_v2.a,this.m_v2.wA.x,this.m_v2.wA.y,this.m_v2.wB.x,this.m_v2.wB.y,this.m_v3.a,this.m_v3.wA.x,this.m_v3.wA.y,this.m_v3.wB.x,this.m_v3.wB.y].toString()}else if(this.m_count===2){return["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y,this.m_v2.a,this.m_v2.wA.x,this.m_v2.wA.y,this.m_v2.wB.x,this.m_v2.wB.y].toString()}else if(this.m_count===1){return["+"+this.m_count,this.m_v1.a,this.m_v1.wA.x,this.m_v1.wA.y,this.m_v1.wB.x,this.m_v1.wB.y].toString()}else{return"+"+this.m_count}};Simplex2.prototype.readCache=function(cache2,proxyA,transformA,proxyB,transformB){this.m_count=cache2.count;for(var i=0;i<this.m_count;++i){var v3=this.m_v[i];v3.indexA=cache2.indexA[i];v3.indexB=cache2.indexB[i];var wALocal=proxyA.getVertex(v3.indexA);var wBLocal=proxyB.getVertex(v3.indexB);transformVec2(v3.wA,transformA,wALocal);transformVec2(v3.wB,transformB,wBLocal);subVec2(v3.w,v3.wB,v3.wA);v3.a=0}if(this.m_count>1){var metric1=cache2.metric;var metric2=this.getMetric();if(metric2<.5*metric1||2*metric1<metric2||metric2<EPSILON){this.m_count=0}}if(this.m_count===0){var v3=this.m_v[0];v3.indexA=0;v3.indexB=0;var wALocal=proxyA.getVertex(0);var wBLocal=proxyB.getVertex(0);transformVec2(v3.wA,transformA,wALocal);transformVec2(v3.wB,transformB,wBLocal);subVec2(v3.w,v3.wB,v3.wA);v3.a=1;this.m_count=1}};Simplex2.prototype.writeCache=function(cache2){cache2.metric=this.getMetric();cache2.count=this.m_count;for(var i=0;i<this.m_count;++i){cache2.indexA[i]=this.m_v[i].indexA;cache2.indexB[i]=this.m_v[i].indexB}};Simplex2.prototype.getSearchDirection=function(){var v13=this.m_v1;var v22=this.m_v2;switch(this.m_count){case 1:return setVec2(searchDirection_reuse,-v13.w.x,-v13.w.y);case 2:{subVec2(e12,v22.w,v13.w);var sgn=-crossVec2Vec2(e12,v13.w);if(sgn>0){return setVec2(searchDirection_reuse,-e12.y,e12.x)}else{return setVec2(searchDirection_reuse,e12.y,-e12.x)}}default:return zeroVec2(searchDirection_reuse)}};Simplex2.prototype.getClosestPoint=function(){var v13=this.m_v1;var v22=this.m_v2;switch(this.m_count){case 0:return zeroVec2(closestPoint_reuse);case 1:return copyVec2(closestPoint_reuse,v13.w);case 2:return combine2Vec2(closestPoint_reuse,v13.a,v13.w,v22.a,v22.w);case 3:return zeroVec2(closestPoint_reuse);default:return zeroVec2(closestPoint_reuse)}};Simplex2.prototype.getWitnessPoints=function(pA2,pB2){var v13=this.m_v1;var v22=this.m_v2;var v3=this.m_v3;switch(this.m_count){case 0:break;case 1:copyVec2(pA2,v13.wA);copyVec2(pB2,v13.wB);break;case 2:combine2Vec2(pA2,v13.a,v13.wA,v22.a,v22.wA);combine2Vec2(pB2,v13.a,v13.wB,v22.a,v22.wB);break;case 3:combine3Vec2(pA2,v13.a,v13.wA,v22.a,v22.wA,v3.a,v3.wA);copyVec2(pB2,pA2);break}};Simplex2.prototype.getMetric=function(){switch(this.m_count){case 0:return 0;case 1:return 0;case 2:return distVec2(this.m_v1.w,this.m_v2.w);case 3:return crossVec2Vec2(subVec2(temp1,this.m_v2.w,this.m_v1.w),subVec2(temp2,this.m_v3.w,this.m_v1.w));default:return 0}};Simplex2.prototype.solve=function(){switch(this.m_count){case 1:break;case 2:this.solve2();break;case 3:this.solve3();break}};Simplex2.prototype.solve2=function(){var w1=this.m_v1.w;var w2=this.m_v2.w;subVec2(e12,w2,w1);var d12_2=-dotVec2(w1,e12);if(d12_2<=0){this.m_v1.a=1;this.m_count=1;return}var d12_1=dotVec2(w2,e12);if(d12_1<=0){this.m_v2.a=1;this.m_count=1;this.m_v1.set(this.m_v2);return}var inv_d12=1/(d12_1+d12_2);this.m_v1.a=d12_1*inv_d12;this.m_v2.a=d12_2*inv_d12;this.m_count=2};Simplex2.prototype.solve3=function(){var w1=this.m_v1.w;var w2=this.m_v2.w;var w3=this.m_v3.w;subVec2(e12,w2,w1);var w1e12=dotVec2(w1,e12);var w2e12=dotVec2(w2,e12);var d12_1=w2e12;var d12_2=-w1e12;subVec2(e13,w3,w1);var w1e13=dotVec2(w1,e13);var w3e13=dotVec2(w3,e13);var d13_1=w3e13;var d13_2=-w1e13;subVec2(e23,w3,w2);var w2e23=dotVec2(w2,e23);var w3e23=dotVec2(w3,e23);var d23_1=w3e23;var d23_2=-w2e23;var n123=crossVec2Vec2(e12,e13);var d123_1=n123*crossVec2Vec2(w2,w3);var d123_2=n123*crossVec2Vec2(w3,w1);var d123_3=n123*crossVec2Vec2(w1,w2);if(d12_2<=0&&d13_2<=0){this.m_v1.a=1;this.m_count=1;return}if(d12_1>0&&d12_2>0&&d123_3<=0){var inv_d12=1/(d12_1+d12_2);this.m_v1.a=d12_1*inv_d12;this.m_v2.a=d12_2*inv_d12;this.m_count=2;return}if(d13_1>0&&d13_2>0&&d123_2<=0){var inv_d13=1/(d13_1+d13_2);this.m_v1.a=d13_1*inv_d13;this.m_v3.a=d13_2*inv_d13;this.m_count=2;this.m_v2.set(this.m_v3);return}if(d12_1<=0&&d23_2<=0){this.m_v2.a=1;this.m_count=1;this.m_v1.set(this.m_v2);return}if(d13_1<=0&&d23_1<=0){this.m_v3.a=1;this.m_count=1;this.m_v1.set(this.m_v3);return}if(d23_1>0&&d23_2>0&&d123_1<=0){var inv_d23=1/(d23_1+d23_2);this.m_v2.a=d23_1*inv_d23;this.m_v3.a=d23_2*inv_d23;this.m_count=2;this.m_v1.set(this.m_v3);return}var inv_d123=1/(d123_1+d123_2+d123_3);this.m_v1.a=d123_1*inv_d123;this.m_v2.a=d123_2*inv_d123;this.m_v3.a=d123_3*inv_d123;this.m_count=3};return Simplex2}();var simplex=new Simplex;var input$1=new DistanceInput;var cache$1=new SimplexCache;var output$1=new DistanceOutput;var testOverlap=function(shapeA,indexA,shapeB,indexB,xfA2,xfB2){input$1.recycle();input$1.proxyA.set(shapeA,indexA);input$1.proxyB.set(shapeB,indexB);copyTransform(input$1.transformA,xfA2);copyTransform(input$1.transformB,xfB2);input$1.useRadii=true;output$1.recycle();cache$1.recycle();Distance(output$1,cache$1,input$1);return output$1.distance<10*EPSILON};Distance.testOverlap=testOverlap;Distance.Input=DistanceInput;Distance.Output=DistanceOutput;Distance.Proxy=DistanceProxy;Distance.Cache=SimplexCache;var ShapeCastInput=function(){function ShapeCastInput2(){this.proxyA=new DistanceProxy;this.proxyB=new DistanceProxy;this.transformA=Transform.identity();this.transformB=Transform.identity();this.translationB=Vec2.zero()}ShapeCastInput2.prototype.recycle=function(){this.proxyA.recycle();this.proxyB.recycle();this.transformA.setIdentity();this.transformB.setIdentity();zeroVec2(this.translationB)};return ShapeCastInput2}();var ShapeCastOutput=function(){function ShapeCastOutput2(){this.point=Vec2.zero();this.normal=Vec2.zero();this.lambda=1;this.iterations=0}return ShapeCastOutput2}();var ShapeCast=function(output2,input2){output2.iterations=0;output2.lambda=1;output2.normal.setZero();output2.point.setZero();var proxyA=input2.proxyA;var proxyB=input2.proxyB;var radiusA=math_max$4(proxyA.m_radius,SettingsInternal.polygonRadius);var radiusB=math_max$4(proxyB.m_radius,SettingsInternal.polygonRadius);var radius=radiusA+radiusB;var xfA2=input2.transformA;var xfB2=input2.transformB;var r=input2.translationB;var n2=Vec2.zero();var lambda=0;var simplex2=new Simplex;simplex2.m_count=0;var vertices=simplex2.m_v;var indexA=proxyA.getSupport(Rot.mulTVec2(xfA2.q,Vec2.neg(r)));var wA=Transform.mulVec2(xfA2,proxyA.getVertex(indexA));var indexB=proxyB.getSupport(Rot.mulTVec2(xfB2.q,r));var wB=Transform.mulVec2(xfB2,proxyB.getVertex(indexB));var v3=Vec2.sub(wA,wB);var sigma=math_max$4(SettingsInternal.polygonRadius,radius-SettingsInternal.polygonRadius);var tolerance=.5*SettingsInternal.linearSlop;var k_maxIters=20;var iter=0;while(iter<k_maxIters&&v3.length()-sigma>tolerance){output2.iterations+=1;indexA=proxyA.getSupport(Rot.mulTVec2(xfA2.q,Vec2.neg(v3)));wA=Transform.mulVec2(xfA2,proxyA.getVertex(indexA));indexB=proxyB.getSupport(Rot.mulTVec2(xfB2.q,v3));wB=Transform.mulVec2(xfB2,proxyB.getVertex(indexB));var p=Vec2.sub(wA,wB);v3.normalize();var vp=Vec2.dot(v3,p);var vr=Vec2.dot(v3,r);if(vp-sigma>lambda*vr){if(vr<=0){return false}lambda=(vp-sigma)/vr;if(lambda>1){return false}n2.setMul(-1,v3);simplex2.m_count=0}var vertex=vertices[simplex2.m_count];vertex.indexA=indexB;vertex.wA=Vec2.combine(1,wB,lambda,r);vertex.indexB=indexA;vertex.wB=wA;vertex.w=Vec2.sub(vertex.wB,vertex.wA);vertex.a=1;simplex2.m_count+=1;switch(simplex2.m_count){case 1:break;case 2:simplex2.solve2();break;case 3:simplex2.solve3();break}if(simplex2.m_count==3){return false}v3.setVec2(simplex2.getClosestPoint());++iter}if(iter==0){return false}var pointA2=Vec2.zero();var pointB2=Vec2.zero();simplex2.getWitnessPoints(pointB2,pointA2);if(v3.lengthSquared()>0){n2.setMul(-1,v3);n2.normalize()}output2.point=Vec2.combine(1,pointA2,radiusA,n2);output2.normal=n2;output2.lambda=lambda;output2.iterations=iter;return true};var math_abs$7=Math.abs;var math_max$3=Math.max;var TOIInput=function(){function TOIInput2(){this.proxyA=new DistanceProxy;this.proxyB=new DistanceProxy;this.sweepA=new Sweep;this.sweepB=new Sweep}TOIInput2.prototype.recycle=function(){this.proxyA.recycle();this.proxyB.recycle();this.sweepA.recycle();this.sweepB.recycle();this.tMax=-1};return TOIInput2}();exports2.TOIOutputState=void 0;(function(TOIOutputState2){TOIOutputState2[TOIOutputState2["e_unset"]=-1]="e_unset";TOIOutputState2[TOIOutputState2["e_unknown"]=0]="e_unknown";TOIOutputState2[TOIOutputState2["e_failed"]=1]="e_failed";TOIOutputState2[TOIOutputState2["e_overlapped"]=2]="e_overlapped";TOIOutputState2[TOIOutputState2["e_touching"]=3]="e_touching";TOIOutputState2[TOIOutputState2["e_separated"]=4]="e_separated"})(exports2.TOIOutputState||(exports2.TOIOutputState={}));var TOIOutput=function(){function TOIOutput2(){this.state=exports2.TOIOutputState.e_unset;this.t=-1}TOIOutput2.prototype.recycle=function(){this.state=exports2.TOIOutputState.e_unset;this.t=-1};return TOIOutput2}();stats.toiTime=0;stats.toiMaxTime=0;stats.toiCalls=0;stats.toiIters=0;stats.toiMaxIters=0;stats.toiRootIters=0;stats.toiMaxRootIters=0;var distanceInput=new DistanceInput;var distanceOutput=new DistanceOutput;var cache=new SimplexCache;var xfA$1=transform(0,0,0);var xfB$1=transform(0,0,0);var temp$4=vec2(0,0);var pointA$2=vec2(0,0);var pointB$2=vec2(0,0);var normal$3=vec2(0,0);var axisA=vec2(0,0);var axisB=vec2(0,0);var localPointA=vec2(0,0);var localPointB=vec2(0,0);var TimeOfImpact=function(output2,input2){var timer=Timer.now();++stats.toiCalls;output2.state=exports2.TOIOutputState.e_unknown;output2.t=input2.tMax;var proxyA=input2.proxyA;var proxyB=input2.proxyB;var sweepA=input2.sweepA;var sweepB=input2.sweepB;sweepA.normalize();sweepB.normalize();var tMax=input2.tMax;var totalRadius=proxyA.m_radius+proxyB.m_radius;var target=math_max$3(SettingsInternal.linearSlop,totalRadius-3*SettingsInternal.linearSlop);var tolerance=.25*SettingsInternal.linearSlop;var t1=0;var k_maxIterations=SettingsInternal.maxTOIIterations;var iter=0;cache.recycle();distanceInput.proxyA.setVertices(proxyA.m_vertices,proxyA.m_count,proxyA.m_radius);distanceInput.proxyB.setVertices(proxyB.m_vertices,proxyB.m_count,proxyB.m_radius);distanceInput.useRadii=false;while(true){sweepA.getTransform(xfA$1,t1);sweepB.getTransform(xfB$1,t1);copyTransform(distanceInput.transformA,xfA$1);copyTransform(distanceInput.transformB,xfB$1);Distance(distanceOutput,cache,distanceInput);if(distanceOutput.distance<=0){output2.state=exports2.TOIOutputState.e_overlapped;output2.t=0;break}if(distanceOutput.distance<target+tolerance){output2.state=exports2.TOIOutputState.e_touching;output2.t=t1;break}separationFunction.initialize(cache,proxyA,sweepA,proxyB,sweepB,t1);var done=false;var t2=tMax;var pushBackIter=0;while(true){var s2=separationFunction.findMinSeparation(t2);if(s2>target+tolerance){output2.state=exports2.TOIOutputState.e_separated;output2.t=tMax;done=true;break}if(s2>target-tolerance){t1=t2;break}var s1=separationFunction.evaluate(t1);if(s1<target-tolerance){output2.state=exports2.TOIOutputState.e_failed;output2.t=t1;done=true;break}if(s1<=target+tolerance){output2.state=exports2.TOIOutputState.e_touching;output2.t=t1;done=true;break}var rootIterCount=0;var a1=t1;var a2=t2;while(true){var t=void 0;if(rootIterCount&1){t=a1+(target-s1)*(a2-a1)/(s2-s1)}else{t=.5*(a1+a2)}++rootIterCount;++stats.toiRootIters;var s3=separationFunction.evaluate(t);if(math_abs$7(s3-target)<tolerance){t2=t;break}if(s3>target){a1=t;s1=s3}else{a2=t;s2=s3}if(rootIterCount===50){break}}stats.toiMaxRootIters=math_max$3(stats.toiMaxRootIters,rootIterCount);++pushBackIter;if(pushBackIter===SettingsInternal.maxPolygonVertices){break}}++iter;++stats.toiIters;if(done){break}if(iter===k_maxIterations){output2.state=exports2.TOIOutputState.e_failed;output2.t=t1;break}}stats.toiMaxIters=math_max$3(stats.toiMaxIters,iter);var time=Timer.diff(timer);stats.toiMaxTime=math_max$3(stats.toiMaxTime,time);stats.toiTime+=time;separationFunction.recycle()};var SeparationFunctionType;(function(SeparationFunctionType2){SeparationFunctionType2[SeparationFunctionType2["e_unset"]=-1]="e_unset";SeparationFunctionType2[SeparationFunctionType2["e_points"]=1]="e_points";SeparationFunctionType2[SeparationFunctionType2["e_faceA"]=2]="e_faceA";SeparationFunctionType2[SeparationFunctionType2["e_faceB"]=3]="e_faceB"})(SeparationFunctionType||(SeparationFunctionType={}));var SeparationFunction=function(){function SeparationFunction2(){this.m_proxyA=null;this.m_proxyB=null;this.m_sweepA=null;this.m_sweepB=null;this.m_type=SeparationFunctionType.e_unset;this.m_localPoint=vec2(0,0);this.m_axis=vec2(0,0);this.indexA=-1;this.indexB=-1}SeparationFunction2.prototype.recycle=function(){this.m_proxyA=null;this.m_proxyB=null;this.m_sweepA=null;this.m_sweepB=null;this.m_type=SeparationFunctionType.e_unset;zeroVec2(this.m_localPoint);zeroVec2(this.m_axis);this.indexA=-1;this.indexB=-1};SeparationFunction2.prototype.initialize=function(cache2,proxyA,sweepA,proxyB,sweepB,t1){var count=cache2.count;this.m_proxyA=proxyA;this.m_proxyB=proxyB;this.m_sweepA=sweepA;this.m_sweepB=sweepB;this.m_sweepA.getTransform(xfA$1,t1);this.m_sweepB.getTransform(xfB$1,t1);if(count===1){this.m_type=SeparationFunctionType.e_points;var localPointA_1=this.m_proxyA.getVertex(cache2.indexA[0]);var localPointB_1=this.m_proxyB.getVertex(cache2.indexB[0]);transformVec2(pointA$2,xfA$1,localPointA_1);transformVec2(pointB$2,xfB$1,localPointB_1);subVec2(this.m_axis,pointB$2,pointA$2);var s2=normalizeVec2Length(this.m_axis);return s2}else if(cache2.indexA[0]===cache2.indexA[1]){this.m_type=SeparationFunctionType.e_faceB;var localPointB1=proxyB.getVertex(cache2.indexB[0]);var localPointB2=proxyB.getVertex(cache2.indexB[1]);crossVec2Num(this.m_axis,subVec2(temp$4,localPointB2,localPointB1),1);normalizeVec2(this.m_axis);rotVec2(normal$3,xfB$1.q,this.m_axis);combine2Vec2(this.m_localPoint,.5,localPointB1,.5,localPointB2);transformVec2(pointB$2,xfB$1,this.m_localPoint);var localPointA_2=proxyA.getVertex(cache2.indexA[0]);var pointA_1=Transform.mulVec2(xfA$1,localPointA_2);var s2=dotVec2(pointA_1,normal$3)-dotVec2(pointB$2,normal$3);if(s2<0){negVec2(this.m_axis);s2=-s2}return s2}else{this.m_type=SeparationFunctionType.e_faceA;var localPointA1=this.m_proxyA.getVertex(cache2.indexA[0]);var localPointA2=this.m_proxyA.getVertex(cache2.indexA[1]);crossVec2Num(this.m_axis,subVec2(temp$4,localPointA2,localPointA1),1);normalizeVec2(this.m_axis);rotVec2(normal$3,xfA$1.q,this.m_axis);combine2Vec2(this.m_localPoint,.5,localPointA1,.5,localPointA2);transformVec2(pointA$2,xfA$1,this.m_localPoint);var localPointB_2=this.m_proxyB.getVertex(cache2.indexB[0]);transformVec2(pointB$2,xfB$1,localPointB_2);var s2=dotVec2(pointB$2,normal$3)-dotVec2(pointA$2,normal$3);if(s2<0){negVec2(this.m_axis);s2=-s2}return s2}};SeparationFunction2.prototype.compute=function(find,t){this.m_sweepA.getTransform(xfA$1,t);this.m_sweepB.getTransform(xfB$1,t);switch(this.m_type){case SeparationFunctionType.e_points:{if(find){derotVec2(axisA,xfA$1.q,this.m_axis);derotVec2(axisB,xfB$1.q,scaleVec2(temp$4,-1,this.m_axis));this.indexA=this.m_proxyA.getSupport(axisA);this.indexB=this.m_proxyB.getSupport(axisB)}copyVec2(localPointA,this.m_proxyA.getVertex(this.indexA));copyVec2(localPointB,this.m_proxyB.getVertex(this.indexB));transformVec2(pointA$2,xfA$1,localPointA);transformVec2(pointB$2,xfB$1,localPointB);var sep=dotVec2(pointB$2,this.m_axis)-dotVec2(pointA$2,this.m_axis);return sep}case SeparationFunctionType.e_faceA:{rotVec2(normal$3,xfA$1.q,this.m_axis);transformVec2(pointA$2,xfA$1,this.m_localPoint);if(find){derotVec2(axisB,xfB$1.q,scaleVec2(temp$4,-1,normal$3));this.indexA=-1;this.indexB=this.m_proxyB.getSupport(axisB)}copyVec2(localPointB,this.m_proxyB.getVertex(this.indexB));transformVec2(pointB$2,xfB$1,localPointB);var sep=dotVec2(pointB$2,normal$3)-dotVec2(pointA$2,normal$3);return sep}case SeparationFunctionType.e_faceB:{rotVec2(normal$3,xfB$1.q,this.m_axis);transformVec2(pointB$2,xfB$1,this.m_localPoint);if(find){derotVec2(axisA,xfA$1.q,scaleVec2(temp$4,-1,normal$3));this.indexB=-1;this.indexA=this.m_proxyA.getSupport(axisA)}copyVec2(localPointA,this.m_proxyA.getVertex(this.indexA));transformVec2(pointA$2,xfA$1,localPointA);var sep=dotVec2(pointA$2,normal$3)-dotVec2(pointB$2,normal$3);return sep}default:if(find){this.indexA=-1;this.indexB=-1}return 0}};SeparationFunction2.prototype.findMinSeparation=function(t){return this.compute(true,t)};SeparationFunction2.prototype.evaluate=function(t){return this.compute(false,t)};return SeparationFunction2}();var separationFunction=new SeparationFunction;TimeOfImpact.Input=TOIInput;TimeOfImpact.Output=TOIOutput;var math_abs$6=Math.abs;var math_sqrt$3=Math.sqrt;var math_min$5=Math.min;var TimeStep=function(){function TimeStep2(){this.dt=0;this.inv_dt=0;this.velocityIterations=0;this.positionIterations=0;this.warmStarting=false;this.blockSolve=true;this.inv_dt0=0;this.dtRatio=1}TimeStep2.prototype.reset=function(dt){if(this.dt>0){this.inv_dt0=this.inv_dt}this.dt=dt;this.inv_dt=dt==0?0:1/dt;this.dtRatio=dt*this.inv_dt0};return TimeStep2}();var s_subStep=new TimeStep;var c=vec2(0,0);var v=vec2(0,0);var translation=vec2(0,0);var input=new TOIInput;var output=new TOIOutput;var backup=new Sweep;var backup1=new Sweep;var backup2=new Sweep;var ContactImpulse=function(){function ContactImpulse2(contact){this.contact=contact;this.normals=[];this.tangents=[]}ContactImpulse2.prototype.recycle=function(){this.normals.length=0;this.tangents.length=0};Object.defineProperty(ContactImpulse2.prototype,"normalImpulses",{get:function(){var contact=this.contact;var normals=this.normals;normals.length=0;for(var p=0;p<contact.v_points.length;++p){normals.push(contact.v_points[p].normalImpulse)}return normals},enumerable:false,configurable:true});Object.defineProperty(ContactImpulse2.prototype,"tangentImpulses",{get:function(){var contact=this.contact;var tangents=this.tangents;tangents.length=0;for(var p=0;p<contact.v_points.length;++p){tangents.push(contact.v_points[p].tangentImpulse)}return tangents},enumerable:false,configurable:true});return ContactImpulse2}();var Solver=function(){function Solver2(world){this.m_world=world;this.m_stack=[];this.m_bodies=[];this.m_contacts=[];this.m_joints=[]}Solver2.prototype.clear=function(){this.m_stack.length=0;this.m_bodies.length=0;this.m_contacts.length=0;this.m_joints.length=0};Solver2.prototype.addBody=function(body){this.m_bodies.push(body)};Solver2.prototype.addContact=function(contact){this.m_contacts.push(contact)};Solver2.prototype.addJoint=function(joint){this.m_joints.push(joint)};Solver2.prototype.solveWorld=function(step){var world=this.m_world;for(var b2=world.m_bodyList;b2;b2=b2.m_next){b2.m_islandFlag=false}for(var c_1=world.m_contactList;c_1;c_1=c_1.m_next){c_1.m_islandFlag=false}for(var j=world.m_jointList;j;j=j.m_next){j.m_islandFlag=false}var stack=this.m_stack;for(var seed=world.m_bodyList;seed;seed=seed.m_next){if(seed.m_islandFlag){continue}if(seed.isAwake()==false||seed.isActive()==false){continue}if(seed.isStatic()){continue}this.clear();stack.push(seed);seed.m_islandFlag=true;while(stack.length>0){var b2=stack.pop();this.addBody(b2);b2.m_awakeFlag=true;if(b2.isStatic()){continue}for(var ce=b2.m_contactList;ce;ce=ce.next){var contact=ce.contact;if(contact.m_islandFlag){continue}if(contact.isEnabled()==false||contact.isTouching()==false){continue}var sensorA=contact.m_fixtureA.m_isSensor;var sensorB=contact.m_fixtureB.m_isSensor;if(sensorA||sensorB){continue}this.addContact(contact);contact.m_islandFlag=true;var other=ce.other;if(other.m_islandFlag){continue}stack.push(other);other.m_islandFlag=true}for(var je=b2.m_jointList;je;je=je.next){if(je.joint.m_islandFlag==true){continue}var other=je.other;if(other.isActive()==false){continue}this.addJoint(je.joint);je.joint.m_islandFlag=true;if(other.m_islandFlag){continue}stack.push(other);other.m_islandFlag=true}}this.solveIsland(step);for(var i=0;i<this.m_bodies.length;++i){var b2=this.m_bodies[i];if(b2.isStatic()){b2.m_islandFlag=false}}}};Solver2.prototype.solveIsland=function(step){var world=this.m_world;var gravity=world.m_gravity;var allowSleep=world.m_allowSleep;var h=step.dt;for(var i=0;i<this.m_bodies.length;++i){var body=this.m_bodies[i];copyVec2(c,body.m_sweep.c);var a2=body.m_sweep.a;copyVec2(v,body.m_linearVelocity);var w=body.m_angularVelocity;copyVec2(body.m_sweep.c0,body.m_sweep.c);body.m_sweep.a0=body.m_sweep.a;if(body.isDynamic()){plusScaleVec2(v,h*body.m_gravityScale,gravity);plusScaleVec2(v,h*body.m_invMass,body.m_force);w+=h*body.m_invI*body.m_torque;scaleVec2(v,1/(1+h*body.m_linearDamping),v);w*=1/(1+h*body.m_angularDamping)}copyVec2(body.c_position.c,c);body.c_position.a=a2;copyVec2(body.c_velocity.v,v);body.c_velocity.w=w}for(var i=0;i<this.m_contacts.length;++i){var contact=this.m_contacts[i];contact.initConstraint(step)}for(var i=0;i<this.m_contacts.length;++i){var contact=this.m_contacts[i];contact.initVelocityConstraint(step)}if(step.warmStarting){for(var i=0;i<this.m_contacts.length;++i){var contact=this.m_contacts[i];contact.warmStartConstraint(step)}}for(var i=0;i<this.m_joints.length;++i){var joint=this.m_joints[i];joint.initVelocityConstraints(step)}for(var i=0;i<step.velocityIterations;++i){for(var j=0;j<this.m_joints.length;++j){var joint=this.m_joints[j];joint.solveVelocityConstraints(step)}for(var j=0;j<this.m_contacts.length;++j){var contact=this.m_contacts[j];contact.solveVelocityConstraint(step)}}for(var i=0;i<this.m_contacts.length;++i){var contact=this.m_contacts[i];contact.storeConstraintImpulses(step)}for(var i=0;i<this.m_bodies.length;++i){var body=this.m_bodies[i];copyVec2(c,body.c_position.c);var a2=body.c_position.a;copyVec2(v,body.c_velocity.v);var w=body.c_velocity.w;scaleVec2(translation,h,v);var translationLengthSqr=lengthSqrVec2(translation);if(translationLengthSqr>SettingsInternal.maxTranslationSquared){var ratio=SettingsInternal.maxTranslation/math_sqrt$3(translationLengthSqr);mulVec2(v,ratio)}var rotation2=h*w;if(rotation2*rotation2>SettingsInternal.maxRotationSquared){var ratio=SettingsInternal.maxRotation/math_abs$6(rotation2);w*=ratio}plusScaleVec2(c,h,v);a2+=h*w;copyVec2(body.c_position.c,c);body.c_position.a=a2;copyVec2(body.c_velocity.v,v);body.c_velocity.w=w}var positionSolved=false;for(var i=0;i<step.positionIterations;++i){var minSeparation=0;for(var j=0;j<this.m_contacts.length;++j){var contact=this.m_contacts[j];var separation=contact.solvePositionConstraint(step);minSeparation=math_min$5(minSeparation,separation)}var contactsOkay=minSeparation>=-3*SettingsInternal.linearSlop;var jointsOkay=true;for(var j=0;j<this.m_joints.length;++j){var joint=this.m_joints[j];var jointOkay=joint.solvePositionConstraints(step);jointsOkay=jointsOkay&&jointOkay}if(contactsOkay&&jointsOkay){positionSolved=true;break}}for(var i=0;i<this.m_bodies.length;++i){var body=this.m_bodies[i];copyVec2(body.m_sweep.c,body.c_position.c);body.m_sweep.a=body.c_position.a;copyVec2(body.m_linearVelocity,body.c_velocity.v);body.m_angularVelocity=body.c_velocity.w;body.synchronizeTransform()}this.postSolveIsland();if(allowSleep){var minSleepTime=Infinity;var linTolSqr=SettingsInternal.linearSleepToleranceSqr;var angTolSqr=SettingsInternal.angularSleepToleranceSqr;for(var i=0;i<this.m_bodies.length;++i){var body=this.m_bodies[i];if(body.isStatic()){continue}if(body.m_autoSleepFlag==false||body.m_angularVelocity*body.m_angularVelocity>angTolSqr||lengthSqrVec2(body.m_linearVelocity)>linTolSqr){body.m_sleepTime=0;minSleepTime=0}else{body.m_sleepTime+=h;minSleepTime=math_min$5(minSleepTime,body.m_sleepTime)}}if(minSleepTime>=SettingsInternal.timeToSleep&&positionSolved){for(var i=0;i<this.m_bodies.length;++i){var body=this.m_bodies[i];body.setAwake(false)}}}};Solver2.prototype.solveWorldTOI=function(step){var world=this.m_world;if(world.m_stepComplete){for(var b2=world.m_bodyList;b2;b2=b2.m_next){b2.m_islandFlag=false;b2.m_sweep.alpha0=0}for(var c_2=world.m_contactList;c_2;c_2=c_2.m_next){c_2.m_toiFlag=false;c_2.m_islandFlag=false;c_2.m_toiCount=0;c_2.m_toi=1}}while(true){var minContact=null;var minAlpha=1;for(var c_3=world.m_contactList;c_3;c_3=c_3.m_next){if(c_3.isEnabled()==false){continue}if(c_3.m_toiCount>SettingsInternal.maxSubSteps){continue}var alpha=1;if(c_3.m_toiFlag){alpha=c_3.m_toi}else{var fA_1=c_3.getFixtureA();var fB_1=c_3.getFixtureB();if(fA_1.isSensor()||fB_1.isSensor()){continue}var bA_1=fA_1.getBody();var bB_1=fB_1.getBody();var activeA=bA_1.isAwake()&&!bA_1.isStatic();var activeB=bB_1.isAwake()&&!bB_1.isStatic();if(activeA==false&&activeB==false){continue}var collideA=bA_1.isBullet()||!bA_1.isDynamic();var collideB=bB_1.isBullet()||!bB_1.isDynamic();if(collideA==false&&collideB==false){continue}var alpha0=bA_1.m_sweep.alpha0;if(bA_1.m_sweep.alpha0<bB_1.m_sweep.alpha0){alpha0=bB_1.m_sweep.alpha0;bA_1.m_sweep.advance(alpha0)}else if(bB_1.m_sweep.alpha0<bA_1.m_sweep.alpha0){alpha0=bA_1.m_sweep.alpha0;bB_1.m_sweep.advance(alpha0)}var indexA=c_3.getChildIndexA();var indexB=c_3.getChildIndexB();input.proxyA.set(fA_1.getShape(),indexA);input.proxyB.set(fB_1.getShape(),indexB);input.sweepA.set(bA_1.m_sweep);input.sweepB.set(bB_1.m_sweep);input.tMax=1;TimeOfImpact(output,input);var beta=output.t;if(output.state==exports2.TOIOutputState.e_touching){alpha=math_min$5(alpha0+(1-alpha0)*beta,1)}else{alpha=1}c_3.m_toi=alpha;c_3.m_toiFlag=true}if(alpha<minAlpha){minContact=c_3;minAlpha=alpha}}if(minContact==null||1-10*EPSILON<minAlpha){world.m_stepComplete=true;break}var fA=minContact.getFixtureA();var fB=minContact.getFixtureB();var bA=fA.getBody();var bB=fB.getBody();backup1.set(bA.m_sweep);backup2.set(bB.m_sweep);bA.advance(minAlpha);bB.advance(minAlpha);minContact.update(world);minContact.m_toiFlag=false;++minContact.m_toiCount;if(minContact.isEnabled()==false||minContact.isTouching()==false){minContact.setEnabled(false);bA.m_sweep.set(backup1);bB.m_sweep.set(backup2);bA.synchronizeTransform();bB.synchronizeTransform();continue}bA.setAwake(true);bB.setAwake(true);this.clear();this.addBody(bA);this.addBody(bB);this.addContact(minContact);bA.m_islandFlag=true;bB.m_islandFlag=true;minContact.m_islandFlag=true;var bodies=[bA,bB];for(var i=0;i<bodies.length;++i){var body=bodies[i];if(body.isDynamic()){for(var ce=body.m_contactList;ce;ce=ce.next){var contact=ce.contact;if(contact.m_islandFlag){continue}var other=ce.other;if(other.isDynamic()&&!body.isBullet()&&!other.isBullet()){continue}var sensorA=contact.m_fixtureA.m_isSensor;var sensorB=contact.m_fixtureB.m_isSensor;if(sensorA||sensorB){continue}backup.set(other.m_sweep);if(other.m_islandFlag==false){other.advance(minAlpha)}contact.update(world);if(contact.isEnabled()==false||contact.isTouching()==false){other.m_sweep.set(backup);other.synchronizeTransform();continue}contact.m_islandFlag=true;this.addContact(contact);if(other.m_islandFlag){continue}other.m_islandFlag=true;if(!other.isStatic()){other.setAwake(true)}this.addBody(other)}}}s_subStep.reset((1-minAlpha)*step.dt);s_subStep.dtRatio=1;s_subStep.positionIterations=20;s_subStep.velocityIterations=step.velocityIterations;s_subStep.warmStarting=false;this.solveIslandTOI(s_subStep,bA,bB);for(var i=0;i<this.m_bodies.length;++i){var body=this.m_bodies[i];body.m_islandFlag=false;if(!body.isDynamic()){continue}body.synchronizeFixtures();for(var ce=body.m_contactList;ce;ce=ce.next){ce.contact.m_toiFlag=false;ce.contact.m_islandFlag=false}}world.findNewContacts();if(world.m_subStepping){world.m_stepComplete=false;break}}};Solver2.prototype.solveIslandTOI=function(subStep,toiA,toiB){for(var i=0;i<this.m_bodies.length;++i){var body=this.m_bodies[i];copyVec2(body.c_position.c,body.m_sweep.c);body.c_position.a=body.m_sweep.a;copyVec2(body.c_velocity.v,body.m_linearVelocity);body.c_velocity.w=body.m_angularVelocity}for(var i=0;i<this.m_contacts.length;++i){var contact=this.m_contacts[i];contact.initConstraint(subStep)}for(var i=0;i<subStep.positionIterations;++i){var minSeparation=0;for(var j=0;j<this.m_contacts.length;++j){var contact=this.m_contacts[j];var separation=contact.solvePositionConstraintTOI(subStep,toiA,toiB);minSeparation=math_min$5(minSeparation,separation)}var contactsOkay=minSeparation>=-1.5*SettingsInternal.linearSlop;if(contactsOkay){break}}var i;copyVec2(toiA.m_sweep.c0,toiA.c_position.c);toiA.m_sweep.a0=toiA.c_position.a;copyVec2(toiB.m_sweep.c0,toiB.c_position.c);toiB.m_sweep.a0=toiB.c_position.a;for(var i=0;i<this.m_contacts.length;++i){var contact=this.m_contacts[i];contact.initVelocityConstraint(subStep)}for(var i=0;i<subStep.velocityIterations;++i){for(var j=0;j<this.m_contacts.length;++j){var contact=this.m_contacts[j];contact.solveVelocityConstraint(subStep)}}var h=subStep.dt;for(var i=0;i<this.m_bodies.length;++i){var body=this.m_bodies[i];copyVec2(c,body.c_position.c);var a2=body.c_position.a;copyVec2(v,body.c_velocity.v);var w=body.c_velocity.w;scaleVec2(translation,h,v);var translationLengthSqr=lengthSqrVec2(translation);if(translationLengthSqr>SettingsInternal.maxTranslationSquared){var ratio=SettingsInternal.maxTranslation/math_sqrt$3(translationLengthSqr);mulVec2(v,ratio)}var rotation2=h*w;if(rotation2*rotation2>SettingsInternal.maxRotationSquared){var ratio=SettingsInternal.maxRotation/math_abs$6(rotation2);w*=ratio}plusScaleVec2(c,h,v);a2+=h*w;copyVec2(body.c_position.c,c);body.c_position.a=a2;copyVec2(body.c_velocity.v,v);body.c_velocity.w=w;copyVec2(body.m_sweep.c,c);body.m_sweep.a=a2;copyVec2(body.m_linearVelocity,v);body.m_angularVelocity=w;body.synchronizeTransform()}this.postSolveIsland()};Solver2.prototype.postSolveIsland=function(){for(var c_5=0;c_5<this.m_contacts.length;++c_5){var contact=this.m_contacts[c_5];this.m_world.postSolve(contact,contact.m_impulse)}};return Solver2}();Solver.TimeStep=TimeStep;var Mat22=function(){function Mat222(a2,b2,c2,d2){if(typeof a2==="object"&&a2!==null){this.ex=Vec2.clone(a2);this.ey=Vec2.clone(b2)}else if(typeof a2==="number"){this.ex=Vec2.neo(a2,c2);this.ey=Vec2.neo(b2,d2)}else{this.ex=Vec2.zero();this.ey=Vec2.zero()}}Mat222.prototype.toString=function(){return JSON.stringify(this)};Mat222.isValid=function(obj){if(obj===null||typeof obj==="undefined"){return false}return Vec2.isValid(obj.ex)&&Vec2.isValid(obj.ey)};Mat222.assert=function(o){};Mat222.prototype.set=function(a2,b2,c2,d2){if(typeof a2==="number"&&typeof b2==="number"&&typeof c2==="number"&&typeof d2==="number"){this.ex.setNum(a2,c2);this.ey.setNum(b2,d2)}else if(typeof a2==="object"&&typeof b2==="object"){this.ex.setVec2(a2);this.ey.setVec2(b2)}else if(typeof a2==="object"){this.ex.setVec2(a2.ex);this.ey.setVec2(a2.ey)}else;};Mat222.prototype.setIdentity=function(){this.ex.x=1;this.ey.x=0;this.ex.y=0;this.ey.y=1};Mat222.prototype.setZero=function(){this.ex.x=0;this.ey.x=0;this.ex.y=0;this.ey.y=0};Mat222.prototype.getInverse=function(){var a2=this.ex.x;var b2=this.ey.x;var c2=this.ex.y;var d2=this.ey.y;var det=a2*d2-b2*c2;if(det!==0){det=1/det}var imx=new Mat222;imx.ex.x=det*d2;imx.ey.x=-det*b2;imx.ex.y=-det*c2;imx.ey.y=det*a2;return imx};Mat222.prototype.solve=function(v3){var a2=this.ex.x;var b2=this.ey.x;var c2=this.ex.y;var d2=this.ey.y;var det=a2*d2-b2*c2;if(det!==0){det=1/det}var w=Vec2.zero();w.x=det*(d2*v3.x-b2*v3.y);w.y=det*(a2*v3.y-c2*v3.x);return w};Mat222.mul=function(mx,v3){if(v3&&"x"in v3&&"y"in v3){var x2=mx.ex.x*v3.x+mx.ey.x*v3.y;var y=mx.ex.y*v3.x+mx.ey.y*v3.y;return Vec2.neo(x2,y)}else if(v3&&"ex"in v3&&"ey"in v3){var a2=mx.ex.x*v3.ex.x+mx.ey.x*v3.ex.y;var b2=mx.ex.x*v3.ey.x+mx.ey.x*v3.ey.y;var c2=mx.ex.y*v3.ex.x+mx.ey.y*v3.ex.y;var d2=mx.ex.y*v3.ey.x+mx.ey.y*v3.ey.y;return new Mat222(a2,b2,c2,d2)}};Mat222.mulVec2=function(mx,v3){var x2=mx.ex.x*v3.x+mx.ey.x*v3.y;var y=mx.ex.y*v3.x+mx.ey.y*v3.y;return Vec2.neo(x2,y)};Mat222.mulMat22=function(mx,v3){var a2=mx.ex.x*v3.ex.x+mx.ey.x*v3.ex.y;var b2=mx.ex.x*v3.ey.x+mx.ey.x*v3.ey.y;var c2=mx.ex.y*v3.ex.x+mx.ey.y*v3.ex.y;var d2=mx.ex.y*v3.ey.x+mx.ey.y*v3.ey.y;return new Mat222(a2,b2,c2,d2)};Mat222.mulT=function(mx,v3){if(v3&&"x"in v3&&"y"in v3){return Vec2.neo(Vec2.dot(v3,mx.ex),Vec2.dot(v3,mx.ey))}else if(v3&&"ex"in v3&&"ey"in v3){var c1=Vec2.neo(Vec2.dot(mx.ex,v3.ex),Vec2.dot(mx.ey,v3.ex));var c2=Vec2.neo(Vec2.dot(mx.ex,v3.ey),Vec2.dot(mx.ey,v3.ey));return new Mat222(c1,c2)}};Mat222.mulTVec2=function(mx,v3){return Vec2.neo(Vec2.dot(v3,mx.ex),Vec2.dot(v3,mx.ey))};Mat222.mulTMat22=function(mx,v3){var c1=Vec2.neo(Vec2.dot(mx.ex,v3.ex),Vec2.dot(mx.ey,v3.ex));var c2=Vec2.neo(Vec2.dot(mx.ex,v3.ey),Vec2.dot(mx.ey,v3.ey));return new Mat222(c1,c2)};Mat222.abs=function(mx){return new Mat222(Vec2.abs(mx.ex),Vec2.abs(mx.ey))};Mat222.add=function(mx1,mx2){return new Mat222(Vec2.add(mx1.ex,mx2.ex),Vec2.add(mx1.ey,mx2.ey))};return Mat222}();var math_sqrt$2=Math.sqrt;var pointA$1=vec2(0,0);var pointB$1=vec2(0,0);var temp$3=vec2(0,0);var cA$1=vec2(0,0);var cB$1=vec2(0,0);var dist=vec2(0,0);var planePoint$2=vec2(0,0);var clipPoint$1=vec2(0,0);exports2.ManifoldType=void 0;(function(ManifoldType2){ManifoldType2[ManifoldType2["e_unset"]=-1]="e_unset";ManifoldType2[ManifoldType2["e_circles"]=0]="e_circles";ManifoldType2[ManifoldType2["e_faceA"]=1]="e_faceA";ManifoldType2[ManifoldType2["e_faceB"]=2]="e_faceB"})(exports2.ManifoldType||(exports2.ManifoldType={}));exports2.ContactFeatureType=void 0;(function(ContactFeatureType2){ContactFeatureType2[ContactFeatureType2["e_unset"]=-1]="e_unset";ContactFeatureType2[ContactFeatureType2["e_vertex"]=0]="e_vertex";ContactFeatureType2[ContactFeatureType2["e_face"]=1]="e_face"})(exports2.ContactFeatureType||(exports2.ContactFeatureType={}));exports2.PointState=void 0;(function(PointState2){PointState2[PointState2["nullState"]=0]="nullState";PointState2[PointState2["addState"]=1]="addState";PointState2[PointState2["persistState"]=2]="persistState";PointState2[PointState2["removeState"]=3]="removeState"})(exports2.PointState||(exports2.PointState={}));var ClipVertex=function(){function ClipVertex2(){this.v=vec2(0,0);this.id=new ContactID}ClipVertex2.prototype.set=function(o){copyVec2(this.v,o.v);this.id.set(o.id)};ClipVertex2.prototype.recycle=function(){zeroVec2(this.v);this.id.recycle()};return ClipVertex2}();var Manifold=function(){function Manifold2(){this.localNormal=vec2(0,0);this.localPoint=vec2(0,0);this.points=[new ManifoldPoint,new ManifoldPoint];this.pointCount=0}Manifold2.prototype.set=function(that){this.type=that.type;copyVec2(this.localNormal,that.localNormal);copyVec2(this.localPoint,that.localPoint);this.pointCount=that.pointCount;this.points[0].set(that.points[0]);this.points[1].set(that.points[1])};Manifold2.prototype.recycle=function(){this.type=exports2.ManifoldType.e_unset;zeroVec2(this.localNormal);zeroVec2(this.localPoint);this.pointCount=0;this.points[0].recycle();this.points[1].recycle()};Manifold2.prototype.getWorldManifold=function(wm,xfA2,radiusA,xfB2,radiusB){if(this.pointCount==0){return wm}wm=wm||new WorldManifold;wm.pointCount=this.pointCount;var normal3=wm.normal;var points=wm.points;var separations=wm.separations;switch(this.type){case exports2.ManifoldType.e_circles:{setVec2(normal3,1,0);var manifoldPoint=this.points[0];transformVec2(pointA$1,xfA2,this.localPoint);transformVec2(pointB$1,xfB2,manifoldPoint.localPoint);subVec2(dist,pointB$1,pointA$1);var lengthSqr=lengthSqrVec2(dist);if(lengthSqr>EPSILON*EPSILON){var length_1=math_sqrt$2(lengthSqr);scaleVec2(normal3,1/length_1,dist)}combine2Vec2(cA$1,1,pointA$1,radiusA,normal3);combine2Vec2(cB$1,1,pointB$1,-radiusB,normal3);combine2Vec2(points[0],.5,cA$1,.5,cB$1);separations[0]=dotVec2(subVec2(temp$3,cB$1,cA$1),normal3);break}case exports2.ManifoldType.e_faceA:{rotVec2(normal3,xfA2.q,this.localNormal);transformVec2(planePoint$2,xfA2,this.localPoint);for(var i=0;i<this.pointCount;++i){var manifoldPoint=this.points[i];transformVec2(clipPoint$1,xfB2,manifoldPoint.localPoint);combine2Vec2(cA$1,1,clipPoint$1,radiusA-dotVec2(subVec2(temp$3,clipPoint$1,planePoint$2),normal3),normal3);combine2Vec2(cB$1,1,clipPoint$1,-radiusB,normal3);combine2Vec2(points[i],.5,cA$1,.5,cB$1);separations[i]=dotVec2(subVec2(temp$3,cB$1,cA$1),normal3)}break}case exports2.ManifoldType.e_faceB:{rotVec2(normal3,xfB2.q,this.localNormal);transformVec2(planePoint$2,xfB2,this.localPoint);for(var i=0;i<this.pointCount;++i){var manifoldPoint=this.points[i];transformVec2(clipPoint$1,xfA2,manifoldPoint.localPoint);combine2Vec2(cB$1,1,clipPoint$1,radiusB-dotVec2(subVec2(temp$3,clipPoint$1,planePoint$2),normal3),normal3);combine2Vec2(cA$1,1,clipPoint$1,-radiusA,normal3);combine2Vec2(points[i],.5,cA$1,.5,cB$1);separations[i]=dotVec2(subVec2(temp$3,cA$1,cB$1),normal3)}negVec2(normal3);break}}return wm};Manifold2.clipSegmentToLine=clipSegmentToLine;Manifold2.ClipVertex=ClipVertex;Manifold2.getPointStates=getPointStates;Manifold2.PointState=exports2.PointState;return Manifold2}();var ManifoldPoint=function(){function ManifoldPoint2(){this.localPoint=vec2(0,0);this.normalImpulse=0;this.tangentImpulse=0;this.id=new ContactID}ManifoldPoint2.prototype.set=function(that){copyVec2(this.localPoint,that.localPoint);this.normalImpulse=that.normalImpulse;this.tangentImpulse=that.tangentImpulse;this.id.set(that.id)};ManifoldPoint2.prototype.recycle=function(){zeroVec2(this.localPoint);this.normalImpulse=0;this.tangentImpulse=0;this.id.recycle()};return ManifoldPoint2}();var ContactID=function(){function ContactID2(){this.key=-1;this.indexA=-1;this.indexB=-1;this.typeA=exports2.ContactFeatureType.e_unset;this.typeB=exports2.ContactFeatureType.e_unset}ContactID2.prototype.setFeatures=function(indexA,typeA,indexB,typeB){this.indexA=indexA;this.indexB=indexB;this.typeA=typeA;this.typeB=typeB;this.key=this.indexA+this.indexB*4+this.typeA*16+this.typeB*64};ContactID2.prototype.set=function(that){this.indexA=that.indexA;this.indexB=that.indexB;this.typeA=that.typeA;this.typeB=that.typeB;this.key=this.indexA+this.indexB*4+this.typeA*16+this.typeB*64};ContactID2.prototype.swapFeatures=function(){var indexA=this.indexA;var indexB=this.indexB;var typeA=this.typeA;var typeB=this.typeB;this.indexA=indexB;this.indexB=indexA;this.typeA=typeB;this.typeB=typeA;this.key=this.indexA+this.indexB*4+this.typeA*16+this.typeB*64};ContactID2.prototype.recycle=function(){this.indexA=0;this.indexB=0;this.typeA=exports2.ContactFeatureType.e_unset;this.typeB=exports2.ContactFeatureType.e_unset;this.key=-1};return ContactID2}();var WorldManifold=function(){function WorldManifold2(){this.normal=vec2(0,0);this.points=[vec2(0,0),vec2(0,0)];this.separations=[0,0];this.pointCount=0}WorldManifold2.prototype.recycle=function(){zeroVec2(this.normal);zeroVec2(this.points[0]);zeroVec2(this.points[1]);this.separations[0]=0;this.separations[1]=0;this.pointCount=0};return WorldManifold2}();function getPointStates(state1,state2,manifold1,manifold2){for(var i=0;i<manifold1.pointCount;++i){var id=manifold1.points[i].id;state1[i]=exports2.PointState.removeState;for(var j=0;j<manifold2.pointCount;++j){if(manifold2.points[j].id.key===id.key){state1[i]=exports2.PointState.persistState;break}}}for(var i=0;i<manifold2.pointCount;++i){var id=manifold2.points[i].id;state2[i]=exports2.PointState.addState;for(var j=0;j<manifold1.pointCount;++j){if(manifold1.points[j].id.key===id.key){state2[i]=exports2.PointState.persistState;break}}}}function clipSegmentToLine(vOut,vIn,normal3,offset,vertexIndexA){var numOut=0;var distance0=dotVec2(normal3,vIn[0].v)-offset;var distance1=dotVec2(normal3,vIn[1].v)-offset;if(distance0<=0)vOut[numOut++].set(vIn[0]);if(distance1<=0)vOut[numOut++].set(vIn[1]);if(distance0*distance1<0){var interp=distance0/(distance0-distance1);combine2Vec2(vOut[numOut].v,1-interp,vIn[0].v,interp,vIn[1].v);vOut[numOut].id.setFeatures(vertexIndexA,exports2.ContactFeatureType.e_vertex,vIn[0].id.indexB,exports2.ContactFeatureType.e_face);++numOut}return numOut}var math_sqrt$1=Math.sqrt;var math_max$2=Math.max;var math_min$4=Math.min;var contactPool=new Pool({create:function(){return new Contact},release:function(contact){contact.recycle()}});var oldManifold=new Manifold;var worldManifold=new WorldManifold;var ContactEdge=function(){function ContactEdge2(contact){this.prev=null;this.next=null;this.other=null;this.contact=contact}ContactEdge2.prototype.recycle=function(){this.prev=null;this.next=null;this.other=null};return ContactEdge2}();function mixFriction(friction1,friction2){return math_sqrt$1(friction1*friction2)}function mixRestitution(restitution1,restitution2){return restitution1>restitution2?restitution1:restitution2}var s_registers=[];var VelocityConstraintPoint=function(){function VelocityConstraintPoint2(){this.rA=vec2(0,0);this.rB=vec2(0,0);this.normalImpulse=0;this.tangentImpulse=0;this.normalMass=0;this.tangentMass=0;this.velocityBias=0}VelocityConstraintPoint2.prototype.recycle=function(){zeroVec2(this.rA);zeroVec2(this.rB);this.normalImpulse=0;this.tangentImpulse=0;this.normalMass=0;this.tangentMass=0;this.velocityBias=0};return VelocityConstraintPoint2}();var cA=vec2(0,0);var vA=vec2(0,0);var cB=vec2(0,0);var vB=vec2(0,0);var tangent$1=vec2(0,0);var xfA=transform(0,0,0);var xfB=transform(0,0,0);var pointA=vec2(0,0);var pointB=vec2(0,0);var clipPoint=vec2(0,0);var planePoint$1=vec2(0,0);var rA=vec2(0,0);var rB=vec2(0,0);var P$1=vec2(0,0);var normal$2=vec2(0,0);var point=vec2(0,0);var dv=vec2(0,0);var dv1=vec2(0,0);var dv2=vec2(0,0);var b=vec2(0,0);var a=vec2(0,0);var x=vec2(0,0);var d=vec2(0,0);var P1=vec2(0,0);var P2=vec2(0,0);var temp$2=vec2(0,0);var Contact=function(){function Contact2(){this.m_nodeA=new ContactEdge(this);this.m_nodeB=new ContactEdge(this);this.m_fixtureA=null;this.m_fixtureB=null;this.m_indexA=-1;this.m_indexB=-1;this.m_evaluateFcn=null;this.m_manifold=new Manifold;this.m_prev=null;this.m_next=null;this.m_toi=1;this.m_toiCount=0;this.m_toiFlag=false;this.m_friction=0;this.m_restitution=0;this.m_tangentSpeed=0;this.m_enabledFlag=true;this.m_islandFlag=false;this.m_touchingFlag=false;this.m_filterFlag=false;this.m_bulletHitFlag=false;this.m_impulse=new ContactImpulse(this);this.v_points=[new VelocityConstraintPoint,new VelocityConstraintPoint];this.v_normal=vec2(0,0);this.v_normalMass=new Mat22;this.v_K=new Mat22;this.v_pointCount=0;this.v_tangentSpeed=0;this.v_friction=0;this.v_restitution=0;this.v_invMassA=0;this.v_invMassB=0;this.v_invIA=0;this.v_invIB=0;this.p_localPoints=[vec2(0,0),vec2(0,0)];this.p_localNormal=vec2(0,0);this.p_localPoint=vec2(0,0);this.p_localCenterA=vec2(0,0);this.p_localCenterB=vec2(0,0);this.p_type=exports2.ManifoldType.e_unset;this.p_radiusA=0;this.p_radiusB=0;this.p_pointCount=0;this.p_invMassA=0;this.p_invMassB=0;this.p_invIA=0;this.p_invIB=0}Contact2.prototype.initialize=function(fA,indexA,fB,indexB,evaluateFcn){this.m_fixtureA=fA;this.m_fixtureB=fB;this.m_indexA=indexA;this.m_indexB=indexB;this.m_evaluateFcn=evaluateFcn;this.m_friction=mixFriction(this.m_fixtureA.m_friction,this.m_fixtureB.m_friction);this.m_restitution=mixRestitution(this.m_fixtureA.m_restitution,this.m_fixtureB.m_restitution)};Contact2.prototype.recycle=function(){this.m_nodeA.recycle();this.m_nodeB.recycle();this.m_fixtureA=null;this.m_fixtureB=null;this.m_indexA=-1;this.m_indexB=-1;this.m_evaluateFcn=null;this.m_manifold.recycle();this.m_prev=null;this.m_next=null;this.m_toi=1;this.m_toiCount=0;this.m_toiFlag=false;this.m_friction=0;this.m_restitution=0;this.m_tangentSpeed=0;this.m_enabledFlag=true;this.m_islandFlag=false;this.m_touchingFlag=false;this.m_filterFlag=false;this.m_bulletHitFlag=false;this.m_impulse.recycle();for(var _i=0,_a2=this.v_points;_i<_a2.length;_i++){var point_1=_a2[_i];point_1.recycle()}zeroVec2(this.v_normal);this.v_normalMass.setZero();this.v_K.setZero();this.v_pointCount=0;this.v_tangentSpeed=0;this.v_friction=0;this.v_restitution=0;this.v_invMassA=0;this.v_invMassB=0;this.v_invIA=0;this.v_invIB=0;for(var _b=0,_c=this.p_localPoints;_b<_c.length;_b++){var point_2=_c[_b];zeroVec2(point_2)}zeroVec2(this.p_localNormal);zeroVec2(this.p_localPoint);zeroVec2(this.p_localCenterA);zeroVec2(this.p_localCenterB);this.p_type=exports2.ManifoldType.e_unset;this.p_radiusA=0;this.p_radiusB=0;this.p_pointCount=0;this.p_invMassA=0;this.p_invMassB=0;this.p_invIA=0;this.p_invIB=0};Contact2.prototype.initConstraint=function(step){var fixtureA=this.m_fixtureA;var fixtureB=this.m_fixtureB;if(fixtureA===null||fixtureB===null)return;var bodyA=fixtureA.m_body;var bodyB=fixtureB.m_body;if(bodyA===null||bodyB===null)return;var shapeA=fixtureA.m_shape;var shapeB=fixtureB.m_shape;if(shapeA===null||shapeB===null)return;var manifold=this.m_manifold;var pointCount=manifold.pointCount;this.v_invMassA=bodyA.m_invMass;this.v_invMassB=bodyB.m_invMass;this.v_invIA=bodyA.m_invI;this.v_invIB=bodyB.m_invI;this.v_friction=this.m_friction;this.v_restitution=this.m_restitution;this.v_tangentSpeed=this.m_tangentSpeed;this.v_pointCount=pointCount;this.v_K.setZero();this.v_normalMass.setZero();this.p_invMassA=bodyA.m_invMass;this.p_invMassB=bodyB.m_invMass;this.p_invIA=bodyA.m_invI;this.p_invIB=bodyB.m_invI;copyVec2(this.p_localCenterA,bodyA.m_sweep.localCenter);copyVec2(this.p_localCenterB,bodyB.m_sweep.localCenter);this.p_radiusA=shapeA.m_radius;this.p_radiusB=shapeB.m_radius;this.p_type=manifold.type;copyVec2(this.p_localNormal,manifold.localNormal);copyVec2(this.p_localPoint,manifold.localPoint);this.p_pointCount=pointCount;for(var j=0;j<SettingsInternal.maxManifoldPoints;++j){this.v_points[j].recycle();zeroVec2(this.p_localPoints[j])}for(var j=0;j<pointCount;++j){var cp=manifold.points[j];var vcp=this.v_points[j];if(step.warmStarting){vcp.normalImpulse=step.dtRatio*cp.normalImpulse;vcp.tangentImpulse=step.dtRatio*cp.tangentImpulse}copyVec2(this.p_localPoints[j],cp.localPoint)}};Contact2.prototype.getManifold=function(){return this.m_manifold};Contact2.prototype.getWorldManifold=function(worldManifold2){var fixtureA=this.m_fixtureA;var fixtureB=this.m_fixtureB;if(fixtureA===null||fixtureB===null)return;var bodyA=fixtureA.m_body;var bodyB=fixtureB.m_body;if(bodyA===null||bodyB===null)return;var shapeA=fixtureA.m_shape;var shapeB=fixtureB.m_shape;if(shapeA===null||shapeB===null)return;return this.m_manifold.getWorldManifold(worldManifold2,bodyA.getTransform(),shapeA.m_radius,bodyB.getTransform(),shapeB.m_radius)};Contact2.prototype.setEnabled=function(flag){this.m_enabledFlag=!!flag};Contact2.prototype.isEnabled=function(){return this.m_enabledFlag};Contact2.prototype.isTouching=function(){return this.m_touchingFlag};Contact2.prototype.getNext=function(){return this.m_next};Contact2.prototype.getFixtureA=function(){return this.m_fixtureA};Contact2.prototype.getFixtureB=function(){return this.m_fixtureB};Contact2.prototype.getChildIndexA=function(){return this.m_indexA};Contact2.prototype.getChildIndexB=function(){return this.m_indexB};Contact2.prototype.flagForFiltering=function(){this.m_filterFlag=true};Contact2.prototype.setFriction=function(friction){this.m_friction=friction};Contact2.prototype.getFriction=function(){return this.m_friction};Contact2.prototype.resetFriction=function(){var fixtureA=this.m_fixtureA;var fixtureB=this.m_fixtureB;if(fixtureA===null||fixtureB===null)return;this.m_friction=mixFriction(fixtureA.m_friction,fixtureB.m_friction)};Contact2.prototype.setRestitution=function(restitution){this.m_restitution=restitution};Contact2.prototype.getRestitution=function(){return this.m_restitution};Contact2.prototype.resetRestitution=function(){var fixtureA=this.m_fixtureA;var fixtureB=this.m_fixtureB;if(fixtureA===null||fixtureB===null)return;this.m_restitution=mixRestitution(fixtureA.m_restitution,fixtureB.m_restitution)};Contact2.prototype.setTangentSpeed=function(speed){this.m_tangentSpeed=speed};Contact2.prototype.getTangentSpeed=function(){return this.m_tangentSpeed};Contact2.prototype.evaluate=function(manifold,xfA2,xfB2){var fixtureA=this.m_fixtureA;var fixtureB=this.m_fixtureB;if(fixtureA===null||fixtureB===null)return;this.m_evaluateFcn(manifold,xfA2,fixtureA,this.m_indexA,xfB2,fixtureB,this.m_indexB)};Contact2.prototype.update=function(listener){var fixtureA=this.m_fixtureA;var fixtureB=this.m_fixtureB;if(fixtureA===null||fixtureB===null)return;var bodyA=fixtureA.m_body;var bodyB=fixtureB.m_body;if(bodyA===null||bodyB===null)return;var shapeA=fixtureA.m_shape;var shapeB=fixtureB.m_shape;if(shapeA===null||shapeB===null)return;this.m_enabledFlag=true;var touching=false;var wasTouching=this.m_touchingFlag;var sensorA=fixtureA.m_isSensor;var sensorB=fixtureB.m_isSensor;var sensor=sensorA||sensorB;var xfA2=bodyA.m_xf;var xfB2=bodyB.m_xf;if(sensor){touching=testOverlap(shapeA,this.m_indexA,shapeB,this.m_indexB,xfA2,xfB2);this.m_manifold.pointCount=0}else{oldManifold.recycle();oldManifold.set(this.m_manifold);this.m_manifold.recycle();this.evaluate(this.m_manifold,xfA2,xfB2);touching=this.m_manifold.pointCount>0;for(var i=0;i<this.m_manifold.pointCount;++i){var nmp=this.m_manifold.points[i];nmp.normalImpulse=0;nmp.tangentImpulse=0;for(var j=0;j<oldManifold.pointCount;++j){var omp=oldManifold.points[j];if(omp.id.key===nmp.id.key){nmp.normalImpulse=omp.normalImpulse;nmp.tangentImpulse=omp.tangentImpulse;break}}}if(touching!==wasTouching){bodyA.setAwake(true);bodyB.setAwake(true)}}this.m_touchingFlag=touching;var hasListener=typeof listener==="object"&&listener!==null;if(!wasTouching&&touching&&hasListener){listener.beginContact(this)}if(wasTouching&&!touching&&hasListener){listener.endContact(this)}if(!sensor&&touching&&hasListener&&oldManifold){listener.preSolve(this,oldManifold)}};Contact2.prototype.solvePositionConstraint=function(step){return this._solvePositionConstraint(step,null,null)};Contact2.prototype.solvePositionConstraintTOI=function(step,toiA,toiB){return this._solvePositionConstraint(step,toiA,toiB)};Contact2.prototype._solvePositionConstraint=function(step,toiA,toiB){var toi=toiA!==null&&toiB!==null?true:false;var minSeparation=0;var fixtureA=this.m_fixtureA;var fixtureB=this.m_fixtureB;if(fixtureA===null||fixtureB===null)return minSeparation;var bodyA=fixtureA.m_body;var bodyB=fixtureB.m_body;if(bodyA===null||bodyB===null)return minSeparation;var positionA=bodyA.c_position;var positionB=bodyB.c_position;var localCenterA=this.p_localCenterA;var localCenterB=this.p_localCenterB;var mA=0;var iA=0;if(!toi||bodyA===toiA||bodyA===toiB){mA=this.p_invMassA;iA=this.p_invIA}var mB=0;var iB=0;if(!toi||bodyB===toiA||bodyB===toiB){mB=this.p_invMassB;iB=this.p_invIB}copyVec2(cA,positionA.c);var aA=positionA.a;copyVec2(cB,positionB.c);var aB=positionB.a;for(var j=0;j<this.p_pointCount;++j){getTransform(xfA,localCenterA,cA,aA);getTransform(xfB,localCenterB,cB,aB);var separation=void 0;switch(this.p_type){case exports2.ManifoldType.e_circles:{transformVec2(pointA,xfA,this.p_localPoint);transformVec2(pointB,xfB,this.p_localPoints[0]);subVec2(normal$2,pointB,pointA);normalizeVec2(normal$2);combine2Vec2(point,.5,pointA,.5,pointB);separation=dotVec2(pointB,normal$2)-dotVec2(pointA,normal$2)-this.p_radiusA-this.p_radiusB;break}case exports2.ManifoldType.e_faceA:{rotVec2(normal$2,xfA.q,this.p_localNormal);transformVec2(planePoint$1,xfA,this.p_localPoint);transformVec2(clipPoint,xfB,this.p_localPoints[j]);separation=dotVec2(clipPoint,normal$2)-dotVec2(planePoint$1,normal$2)-this.p_radiusA-this.p_radiusB;copyVec2(point,clipPoint);break}case exports2.ManifoldType.e_faceB:{rotVec2(normal$2,xfB.q,this.p_localNormal);transformVec2(planePoint$1,xfB,this.p_localPoint);transformVec2(clipPoint,xfA,this.p_localPoints[j]);separation=dotVec2(clipPoint,normal$2)-dotVec2(planePoint$1,normal$2)-this.p_radiusA-this.p_radiusB;copyVec2(point,clipPoint);negVec2(normal$2);break}default:{return minSeparation}}subVec2(rA,point,cA);subVec2(rB,point,cB);minSeparation=math_min$4(minSeparation,separation);var baumgarte=toi?SettingsInternal.toiBaugarte:SettingsInternal.baumgarte;var linearSlop=SettingsInternal.linearSlop;var maxLinearCorrection=SettingsInternal.maxLinearCorrection;var C=clamp(baumgarte*(separation+linearSlop),-maxLinearCorrection,0);var rnA=crossVec2Vec2(rA,normal$2);var rnB=crossVec2Vec2(rB,normal$2);var K=mA+mB+iA*rnA*rnA+iB*rnB*rnB;var impulse=K>0?-C/K:0;scaleVec2(P$1,impulse,normal$2);minusScaleVec2(cA,mA,P$1);aA-=iA*crossVec2Vec2(rA,P$1);plusScaleVec2(cB,mB,P$1);aB+=iB*crossVec2Vec2(rB,P$1)}copyVec2(positionA.c,cA);positionA.a=aA;copyVec2(positionB.c,cB);positionB.a=aB;return minSeparation};Contact2.prototype.initVelocityConstraint=function(step){var fixtureA=this.m_fixtureA;var fixtureB=this.m_fixtureB;if(fixtureA===null||fixtureB===null)return;var bodyA=fixtureA.m_body;var bodyB=fixtureB.m_body;if(bodyA===null||bodyB===null)return;var velocityA=bodyA.c_velocity;var velocityB=bodyB.c_velocity;var positionA=bodyA.c_position;var positionB=bodyB.c_position;var radiusA=this.p_radiusA;var radiusB=this.p_radiusB;var manifold=this.m_manifold;var mA=this.v_invMassA;var mB=this.v_invMassB;var iA=this.v_invIA;var iB=this.v_invIB;var localCenterA=this.p_localCenterA;var localCenterB=this.p_localCenterB;copyVec2(cA,positionA.c);var aA=positionA.a;copyVec2(vA,velocityA.v);var wA=velocityA.w;copyVec2(cB,positionB.c);var aB=positionB.a;copyVec2(vB,velocityB.v);var wB=velocityB.w;getTransform(xfA,localCenterA,cA,aA);getTransform(xfB,localCenterB,cB,aB);worldManifold.recycle();manifold.getWorldManifold(worldManifold,xfA,radiusA,xfB,radiusB);copyVec2(this.v_normal,worldManifold.normal);for(var j=0;j<this.v_pointCount;++j){var vcp=this.v_points[j];var wmp=worldManifold.points[j];subVec2(vcp.rA,wmp,cA);subVec2(vcp.rB,wmp,cB);var rnA=crossVec2Vec2(vcp.rA,this.v_normal);var rnB=crossVec2Vec2(vcp.rB,this.v_normal);var kNormal=mA+mB+iA*rnA*rnA+iB*rnB*rnB;vcp.normalMass=kNormal>0?1/kNormal:0;crossVec2Num(tangent$1,this.v_normal,1);var rtA=crossVec2Vec2(vcp.rA,tangent$1);var rtB=crossVec2Vec2(vcp.rB,tangent$1);var kTangent=mA+mB+iA*rtA*rtA+iB*rtB*rtB;vcp.tangentMass=kTangent>0?1/kTangent:0;vcp.velocityBias=0;var vRel=0;vRel+=dotVec2(this.v_normal,vB);vRel+=dotVec2(this.v_normal,crossNumVec2(temp$2,wB,vcp.rB));vRel-=dotVec2(this.v_normal,vA);vRel-=dotVec2(this.v_normal,crossNumVec2(temp$2,wA,vcp.rA));if(vRel<-SettingsInternal.velocityThreshold){vcp.velocityBias=-this.v_restitution*vRel}}if(this.v_pointCount==2&&step.blockSolve){var vcp1=this.v_points[0];var vcp2=this.v_points[1];var rn1A=crossVec2Vec2(vcp1.rA,this.v_normal);var rn1B=crossVec2Vec2(vcp1.rB,this.v_normal);var rn2A=crossVec2Vec2(vcp2.rA,this.v_normal);var rn2B=crossVec2Vec2(vcp2.rB,this.v_normal);var k11=mA+mB+iA*rn1A*rn1A+iB*rn1B*rn1B;var k22=mA+mB+iA*rn2A*rn2A+iB*rn2B*rn2B;var k12=mA+mB+iA*rn1A*rn2A+iB*rn1B*rn2B;var k_maxConditionNumber=1e3;if(k11*k11<k_maxConditionNumber*(k11*k22-k12*k12)){this.v_K.ex.setNum(k11,k12);this.v_K.ey.setNum(k12,k22);var a_1=this.v_K.ex.x;var b_1=this.v_K.ey.x;var c2=this.v_K.ex.y;var d_1=this.v_K.ey.y;var det=a_1*d_1-b_1*c2;if(det!==0){det=1/det}this.v_normalMass.ex.x=det*d_1;this.v_normalMass.ey.x=-det*b_1;this.v_normalMass.ex.y=-det*c2;this.v_normalMass.ey.y=det*a_1}else{this.v_pointCount=1}}copyVec2(positionA.c,cA);positionA.a=aA;copyVec2(velocityA.v,vA);velocityA.w=wA;copyVec2(positionB.c,cB);positionB.a=aB;copyVec2(velocityB.v,vB);velocityB.w=wB};Contact2.prototype.warmStartConstraint=function(step){var fixtureA=this.m_fixtureA;var fixtureB=this.m_fixtureB;if(fixtureA===null||fixtureB===null)return;var bodyA=fixtureA.m_body;var bodyB=fixtureB.m_body;if(bodyA===null||bodyB===null)return;var velocityA=bodyA.c_velocity;var velocityB=bodyB.c_velocity;var mA=this.v_invMassA;var iA=this.v_invIA;var mB=this.v_invMassB;var iB=this.v_invIB;copyVec2(vA,velocityA.v);var wA=velocityA.w;copyVec2(vB,velocityB.v);var wB=velocityB.w;copyVec2(normal$2,this.v_normal);crossVec2Num(tangent$1,normal$2,1);for(var j=0;j<this.v_pointCount;++j){var vcp=this.v_points[j];combine2Vec2(P$1,vcp.normalImpulse,normal$2,vcp.tangentImpulse,tangent$1);wA-=iA*crossVec2Vec2(vcp.rA,P$1);minusScaleVec2(vA,mA,P$1);wB+=iB*crossVec2Vec2(vcp.rB,P$1);plusScaleVec2(vB,mB,P$1)}copyVec2(velocityA.v,vA);velocityA.w=wA;copyVec2(velocityB.v,vB);velocityB.w=wB};Contact2.prototype.storeConstraintImpulses=function(step){var manifold=this.m_manifold;for(var j=0;j<this.v_pointCount;++j){manifold.points[j].normalImpulse=this.v_points[j].normalImpulse;manifold.points[j].tangentImpulse=this.v_points[j].tangentImpulse}};Contact2.prototype.solveVelocityConstraint=function(step){var fixtureA=this.m_fixtureA;var fixtureB=this.m_fixtureB;if(fixtureA===null||fixtureB===null)return;var bodyA=fixtureA.m_body;var bodyB=fixtureB.m_body;if(bodyA===null||bodyB===null)return;var velocityA=bodyA.c_velocity;var velocityB=bodyB.c_velocity;var mA=this.v_invMassA;var iA=this.v_invIA;var mB=this.v_invMassB;var iB=this.v_invIB;copyVec2(vA,velocityA.v);var wA=velocityA.w;copyVec2(vB,velocityB.v);var wB=velocityB.w;copyVec2(normal$2,this.v_normal);crossVec2Num(tangent$1,normal$2,1);var friction=this.v_friction;for(var j=0;j<this.v_pointCount;++j){var vcp=this.v_points[j];zeroVec2(dv);plusVec2(dv,vB);plusVec2(dv,crossNumVec2(temp$2,wB,vcp.rB));minusVec2(dv,vA);minusVec2(dv,crossNumVec2(temp$2,wA,vcp.rA));var vt=dotVec2(dv,tangent$1)-this.v_tangentSpeed;var lambda=vcp.tangentMass*-vt;var maxFriction=friction*vcp.normalImpulse;var newImpulse=clamp(vcp.tangentImpulse+lambda,-maxFriction,maxFriction);lambda=newImpulse-vcp.tangentImpulse;vcp.tangentImpulse=newImpulse;scaleVec2(P$1,lambda,tangent$1);minusScaleVec2(vA,mA,P$1);wA-=iA*crossVec2Vec2(vcp.rA,P$1);plusScaleVec2(vB,mB,P$1);wB+=iB*crossVec2Vec2(vcp.rB,P$1)}if(this.v_pointCount==1||step.blockSolve==false){for(var i=0;i<this.v_pointCount;++i){var vcp=this.v_points[i];zeroVec2(dv);plusVec2(dv,vB);plusVec2(dv,crossNumVec2(temp$2,wB,vcp.rB));minusVec2(dv,vA);minusVec2(dv,crossNumVec2(temp$2,wA,vcp.rA));var vn=dotVec2(dv,normal$2);var lambda=-vcp.normalMass*(vn-vcp.velocityBias);var newImpulse=math_max$2(vcp.normalImpulse+lambda,0);lambda=newImpulse-vcp.normalImpulse;vcp.normalImpulse=newImpulse;scaleVec2(P$1,lambda,normal$2);minusScaleVec2(vA,mA,P$1);wA-=iA*crossVec2Vec2(vcp.rA,P$1);plusScaleVec2(vB,mB,P$1);wB+=iB*crossVec2Vec2(vcp.rB,P$1)}}else{var vcp1=this.v_points[0];var vcp2=this.v_points[1];setVec2(a,vcp1.normalImpulse,vcp2.normalImpulse);zeroVec2(dv1);plusVec2(dv1,vB);plusVec2(dv1,crossNumVec2(temp$2,wB,vcp1.rB));minusVec2(dv1,vA);minusVec2(dv1,crossNumVec2(temp$2,wA,vcp1.rA));zeroVec2(dv2);plusVec2(dv2,vB);plusVec2(dv2,crossNumVec2(temp$2,wB,vcp2.rB));minusVec2(dv2,vA);minusVec2(dv2,crossNumVec2(temp$2,wA,vcp2.rA));var vn1=dotVec2(dv1,normal$2);var vn2=dotVec2(dv2,normal$2);setVec2(b,vn1-vcp1.velocityBias,vn2-vcp2.velocityBias);b.x-=this.v_K.ex.x*a.x+this.v_K.ey.x*a.y;b.y-=this.v_K.ex.y*a.x+this.v_K.ey.y*a.y;while(true){zeroVec2(x);x.x=-(this.v_normalMass.ex.x*b.x+this.v_normalMass.ey.x*b.y);x.y=-(this.v_normalMass.ex.y*b.x+this.v_normalMass.ey.y*b.y);if(x.x>=0&&x.y>=0){subVec2(d,x,a);scaleVec2(P1,d.x,normal$2);scaleVec2(P2,d.y,normal$2);combine3Vec2(vA,-mA,P1,-mA,P2,1,vA);wA-=iA*(crossVec2Vec2(vcp1.rA,P1)+crossVec2Vec2(vcp2.rA,P2));combine3Vec2(vB,mB,P1,mB,P2,1,vB);wB+=iB*(crossVec2Vec2(vcp1.rB,P1)+crossVec2Vec2(vcp2.rB,P2));vcp1.normalImpulse=x.x;vcp2.normalImpulse=x.y;break}x.x=-vcp1.normalMass*b.x;x.y=0;vn1=0;vn2=this.v_K.ex.y*x.x+b.y;if(x.x>=0&&vn2>=0){subVec2(d,x,a);scaleVec2(P1,d.x,normal$2);scaleVec2(P2,d.y,normal$2);combine3Vec2(vA,-mA,P1,-mA,P2,1,vA);wA-=iA*(crossVec2Vec2(vcp1.rA,P1)+crossVec2Vec2(vcp2.rA,P2));combine3Vec2(vB,mB,P1,mB,P2,1,vB);wB+=iB*(crossVec2Vec2(vcp1.rB,P1)+crossVec2Vec2(vcp2.rB,P2));vcp1.normalImpulse=x.x;vcp2.normalImpulse=x.y;break}x.x=0;x.y=-vcp2.normalMass*b.y;vn1=this.v_K.ey.x*x.y+b.x;vn2=0;if(x.y>=0&&vn1>=0){subVec2(d,x,a);scaleVec2(P1,d.x,normal$2);scaleVec2(P2,d.y,normal$2);combine3Vec2(vA,-mA,P1,-mA,P2,1,vA);wA-=iA*(crossVec2Vec2(vcp1.rA,P1)+crossVec2Vec2(vcp2.rA,P2));combine3Vec2(vB,mB,P1,mB,P2,1,vB);wB+=iB*(crossVec2Vec2(vcp1.rB,P1)+crossVec2Vec2(vcp2.rB,P2));vcp1.normalImpulse=x.x;vcp2.normalImpulse=x.y;break}x.x=0;x.y=0;vn1=b.x;vn2=b.y;if(vn1>=0&&vn2>=0){subVec2(d,x,a);scaleVec2(P1,d.x,normal$2);scaleVec2(P2,d.y,normal$2);combine3Vec2(vA,-mA,P1,-mA,P2,1,vA);wA-=iA*(crossVec2Vec2(vcp1.rA,P1)+crossVec2Vec2(vcp2.rA,P2));combine3Vec2(vB,mB,P1,mB,P2,1,vB);wB+=iB*(crossVec2Vec2(vcp1.rB,P1)+crossVec2Vec2(vcp2.rB,P2));vcp1.normalImpulse=x.x;vcp2.normalImpulse=x.y;break}break}}copyVec2(velocityA.v,vA);velocityA.w=wA;copyVec2(velocityB.v,vB);velocityB.w=wB};Contact2.addType=function(type1,type2,callback){s_registers[type1]=s_registers[type1]||{};s_registers[type1][type2]=callback};Contact2.create=function(fixtureA,indexA,fixtureB,indexB){var typeA=fixtureA.m_shape.m_type;var typeB=fixtureB.m_shape.m_type;var contact=contactPool.allocate();var evaluateFcn;if(evaluateFcn=s_registers[typeA]&&s_registers[typeA][typeB]){contact.initialize(fixtureA,indexA,fixtureB,indexB,evaluateFcn)}else if(evaluateFcn=s_registers[typeB]&&s_registers[typeB][typeA]){contact.initialize(fixtureB,indexB,fixtureA,indexA,evaluateFcn)}else{return null}fixtureA=contact.m_fixtureA;fixtureB=contact.m_fixtureB;indexA=contact.getChildIndexA();indexB=contact.getChildIndexB();var bodyA=fixtureA.m_body;var bodyB=fixtureB.m_body;contact.m_nodeA.contact=contact;contact.m_nodeA.other=bodyB;contact.m_nodeA.prev=null;contact.m_nodeA.next=bodyA.m_contactList;if(bodyA.m_contactList!=null){bodyA.m_contactList.prev=contact.m_nodeA}bodyA.m_contactList=contact.m_nodeA;contact.m_nodeB.contact=contact;contact.m_nodeB.other=bodyA;contact.m_nodeB.prev=null;contact.m_nodeB.next=bodyB.m_contactList;if(bodyB.m_contactList!=null){bodyB.m_contactList.prev=contact.m_nodeB}bodyB.m_contactList=contact.m_nodeB;if(fixtureA.isSensor()==false&&fixtureB.isSensor()==false){bodyA.setAwake(true);bodyB.setAwake(true)}return contact};Contact2.destroy=function(contact,listener){var fixtureA=contact.m_fixtureA;var fixtureB=contact.m_fixtureB;if(fixtureA===null||fixtureB===null)return;var bodyA=fixtureA.m_body;var bodyB=fixtureB.m_body;if(bodyA===null||bodyB===null)return;if(contact.isTouching()){listener.endContact(contact)}if(contact.m_nodeA.prev){contact.m_nodeA.prev.next=contact.m_nodeA.next}if(contact.m_nodeA.next){contact.m_nodeA.next.prev=contact.m_nodeA.prev}if(contact.m_nodeA==bodyA.m_contactList){bodyA.m_contactList=contact.m_nodeA.next}if(contact.m_nodeB.prev){contact.m_nodeB.prev.next=contact.m_nodeB.next}if(contact.m_nodeB.next){contact.m_nodeB.next.prev=contact.m_nodeB.prev}if(contact.m_nodeB==bodyB.m_contactList){bodyB.m_contactList=contact.m_nodeB.next}if(contact.m_manifold.pointCount>0&&!fixtureA.m_isSensor&&!fixtureB.m_isSensor){bodyA.setAwake(true);bodyB.setAwake(true)}contactPool.release(contact)};return Contact2}();var DEFAULTS$b={gravity:Vec2.zero(),allowSleep:true,warmStarting:true,continuousPhysics:true,subStepping:false,blockSolve:true,velocityIterations:8,positionIterations:3};var World=function(){function World2(def){if(!(this instanceof World2)){return new World2(def)}this.s_step=new TimeStep;if(!def){def={}}else if(Vec2.isValid(def)){def={gravity:def}}def=options(def,DEFAULTS$b);this.m_solver=new Solver(this);this.m_broadPhase=new BroadPhase;this.m_contactList=null;this.m_contactCount=0;this.m_bodyList=null;this.m_bodyCount=0;this.m_jointList=null;this.m_jointCount=0;this.m_stepComplete=true;this.m_allowSleep=def.allowSleep;this.m_gravity=Vec2.clone(def.gravity);this.m_clearForces=true;this.m_newFixture=false;this.m_locked=false;this.m_warmStarting=def.warmStarting;this.m_continuousPhysics=def.continuousPhysics;this.m_subStepping=def.subStepping;this.m_blockSolve=def.blockSolve;this.m_velocityIterations=def.velocityIterations;this.m_positionIterations=def.positionIterations;this.m_t=0;this.m_step_callback=[]}World2.prototype._serialize=function(){var bodies=[];var joints=[];for(var b2=this.getBodyList();b2;b2=b2.getNext()){bodies.push(b2)}for(var j=this.getJointList();j;j=j.getNext()){if(typeof j._serialize==="function"){joints.push(j)}}return{gravity:this.m_gravity,bodies:bodies,joints:joints}};World2._deserialize=function(data,context,restore){if(!data){return new World2}var world=new World2(data.gravity);if(data.bodies){for(var i=data.bodies.length-1;i>=0;i-=1){world._addBody(restore(Body,data.bodies[i],world))}}if(data.joints){for(var i=data.joints.length-1;i>=0;i--){world.createJoint(restore(Joint,data.joints[i],world))}}return world};World2.prototype.getBodyList=function(){return this.m_bodyList};World2.prototype.getJointList=function(){return this.m_jointList};World2.prototype.getContactList=function(){return this.m_contactList};World2.prototype.getBodyCount=function(){return this.m_bodyCount};World2.prototype.getJointCount=function(){return this.m_jointCount};World2.prototype.getContactCount=function(){return this.m_contactCount};World2.prototype.setGravity=function(gravity){this.m_gravity.set(gravity)};World2.prototype.getGravity=function(){return this.m_gravity};World2.prototype.isLocked=function(){return this.m_locked};World2.prototype.setAllowSleeping=function(flag){if(flag==this.m_allowSleep){return}this.m_allowSleep=flag;if(this.m_allowSleep==false){for(var b2=this.m_bodyList;b2;b2=b2.m_next){b2.setAwake(true)}}};World2.prototype.getAllowSleeping=function(){return this.m_allowSleep};World2.prototype.setWarmStarting=function(flag){this.m_warmStarting=flag};World2.prototype.getWarmStarting=function(){return this.m_warmStarting};World2.prototype.setContinuousPhysics=function(flag){this.m_continuousPhysics=flag};World2.prototype.getContinuousPhysics=function(){return this.m_continuousPhysics};World2.prototype.setSubStepping=function(flag){this.m_subStepping=flag};World2.prototype.getSubStepping=function(){return this.m_subStepping};World2.prototype.setAutoClearForces=function(flag){this.m_clearForces=flag};World2.prototype.getAutoClearForces=function(){return this.m_clearForces};World2.prototype.clearForces=function(){for(var body=this.m_bodyList;body;body=body.getNext()){body.m_force.setZero();body.m_torque=0}};World2.prototype.queryAABB=function(aabb,callback){var broadPhase=this.m_broadPhase;this.m_broadPhase.query(aabb,(function(proxyId){var proxy=broadPhase.getUserData(proxyId);return callback(proxy.fixture)}))};World2.prototype.rayCast=function(point1,point2,callback){var broadPhase=this.m_broadPhase;this.m_broadPhase.rayCast({maxFraction:1,p1:point1,p2:point2},(function(input2,proxyId){var proxy=broadPhase.getUserData(proxyId);var fixture=proxy.fixture;var index=proxy.childIndex;var output2={};var hit=fixture.rayCast(output2,input2,index);if(hit){var fraction=output2.fraction;var point3=Vec2.add(Vec2.mulNumVec2(1-fraction,input2.p1),Vec2.mulNumVec2(fraction,input2.p2));return callback(fixture,point3,output2.normal,fraction)}return input2.maxFraction}))};World2.prototype.getProxyCount=function(){return this.m_broadPhase.getProxyCount()};World2.prototype.getTreeHeight=function(){return this.m_broadPhase.getTreeHeight()};World2.prototype.getTreeBalance=function(){return this.m_broadPhase.getTreeBalance()};World2.prototype.getTreeQuality=function(){return this.m_broadPhase.getTreeQuality()};World2.prototype.shiftOrigin=function(newOrigin){if(this.isLocked()){return}for(var b2=this.m_bodyList;b2;b2=b2.m_next){b2.m_xf.p.sub(newOrigin);b2.m_sweep.c0.sub(newOrigin);b2.m_sweep.c.sub(newOrigin)}for(var j=this.m_jointList;j;j=j.m_next){j.shiftOrigin(newOrigin)}this.m_broadPhase.shiftOrigin(newOrigin)};World2.prototype._addBody=function(body){if(this.isLocked()){return}body.m_prev=null;body.m_next=this.m_bodyList;if(this.m_bodyList){this.m_bodyList.m_prev=body}this.m_bodyList=body;++this.m_bodyCount};World2.prototype.createBody=function(arg1,arg2){if(this.isLocked()){return null}var def={};if(!arg1);else if(Vec2.isValid(arg1)){def={position:arg1,angle:arg2}}else if(typeof arg1==="object"){def=arg1}var body=new Body(this,def);this._addBody(body);return body};World2.prototype.createDynamicBody=function(arg1,arg2){var def={};if(!arg1);else if(Vec2.isValid(arg1)){def={position:arg1,angle:arg2}}else if(typeof arg1==="object"){def=arg1}def.type="dynamic";return this.createBody(def)};World2.prototype.createKinematicBody=function(arg1,arg2){var def={};if(!arg1);else if(Vec2.isValid(arg1)){def={position:arg1,angle:arg2}}else if(typeof arg1==="object"){def=arg1}def.type="kinematic";return this.createBody(def)};World2.prototype.destroyBody=function(b2){if(this.isLocked()){return}if(b2.m_destroyed){return false}var je=b2.m_jointList;while(je){var je0=je;je=je.next;this.publish("remove-joint",je0.joint);this.destroyJoint(je0.joint);b2.m_jointList=je}b2.m_jointList=null;var ce=b2.m_contactList;while(ce){var ce0=ce;ce=ce.next;this.destroyContact(ce0.contact);b2.m_contactList=ce}b2.m_contactList=null;var f=b2.m_fixtureList;while(f){var f0=f;f=f.m_next;this.publish("remove-fixture",f0);f0.destroyProxies(this.m_broadPhase);b2.m_fixtureList=f}b2.m_fixtureList=null;if(b2.m_prev){b2.m_prev.m_next=b2.m_next}if(b2.m_next){b2.m_next.m_prev=b2.m_prev}if(b2==this.m_bodyList){this.m_bodyList=b2.m_next}b2.m_destroyed=true;--this.m_bodyCount;this.publish("remove-body",b2);return true};World2.prototype.createJoint=function(joint){if(this.isLocked()){return null}joint.m_prev=null;joint.m_next=this.m_jointList;if(this.m_jointList){this.m_jointList.m_prev=joint}this.m_jointList=joint;++this.m_jointCount;joint.m_edgeA.joint=joint;joint.m_edgeA.other=joint.m_bodyB;joint.m_edgeA.prev=null;joint.m_edgeA.next=joint.m_bodyA.m_jointList;if(joint.m_bodyA.m_jointList)joint.m_bodyA.m_jointList.prev=joint.m_edgeA;joint.m_bodyA.m_jointList=joint.m_edgeA;joint.m_edgeB.joint=joint;joint.m_edgeB.other=joint.m_bodyA;joint.m_edgeB.prev=null;joint.m_edgeB.next=joint.m_bodyB.m_jointList;if(joint.m_bodyB.m_jointList)joint.m_bodyB.m_jointList.prev=joint.m_edgeB;joint.m_bodyB.m_jointList=joint.m_edgeB;if(joint.m_collideConnected==false){for(var edge=joint.m_bodyB.getContactList();edge;edge=edge.next){if(edge.other==joint.m_bodyA){edge.contact.flagForFiltering()}}}return joint};World2.prototype.destroyJoint=function(joint){if(this.isLocked()){return}if(joint.m_prev){joint.m_prev.m_next=joint.m_next}if(joint.m_next){joint.m_next.m_prev=joint.m_prev}if(joint==this.m_jointList){this.m_jointList=joint.m_next}var bodyA=joint.m_bodyA;var bodyB=joint.m_bodyB;bodyA.setAwake(true);bodyB.setAwake(true);if(joint.m_edgeA.prev){joint.m_edgeA.prev.next=joint.m_edgeA.next}if(joint.m_edgeA.next){joint.m_edgeA.next.prev=joint.m_edgeA.prev}if(joint.m_edgeA==bodyA.m_jointList){bodyA.m_jointList=joint.m_edgeA.next}joint.m_edgeA.prev=null;joint.m_edgeA.next=null;if(joint.m_edgeB.prev){joint.m_edgeB.prev.next=joint.m_edgeB.next}if(joint.m_edgeB.next){joint.m_edgeB.next.prev=joint.m_edgeB.prev}if(joint.m_edgeB==bodyB.m_jointList){bodyB.m_jointList=joint.m_edgeB.next}joint.m_edgeB.prev=null;joint.m_edgeB.next=null;--this.m_jointCount;if(joint.m_collideConnected==false){var edge=bodyB.getContactList();while(edge){if(edge.other==bodyA){edge.contact.flagForFiltering()}edge=edge.next}}this.publish("remove-joint",joint)};World2.prototype.step=function(timeStep,velocityIterations,positionIterations){this.publish("pre-step",timeStep);if((velocityIterations|0)!==velocityIterations){velocityIterations=0}velocityIterations=velocityIterations||this.m_velocityIterations;positionIterations=positionIterations||this.m_positionIterations;if(this.m_newFixture){this.findNewContacts();this.m_newFixture=false}this.m_locked=true;this.s_step.reset(timeStep);this.s_step.velocityIterations=velocityIterations;this.s_step.positionIterations=positionIterations;this.s_step.warmStarting=this.m_warmStarting;this.s_step.blockSolve=this.m_blockSolve;this.updateContacts();if(this.m_stepComplete&&timeStep>0){this.m_solver.solveWorld(this.s_step);for(var b2=this.m_bodyList;b2;b2=b2.getNext()){if(b2.m_islandFlag==false){continue}if(b2.isStatic()){continue}b2.synchronizeFixtures()}this.findNewContacts()}if(this.m_continuousPhysics&&timeStep>0){this.m_solver.solveWorldTOI(this.s_step)}if(this.m_clearForces){this.clearForces()}this.m_locked=false;var callback;while(callback=this.m_step_callback.shift()){callback(this)}this.publish("post-step",timeStep)};World2.prototype.queueUpdate=function(callback){if(!this.isLocked()){callback(this)}else{this.m_step_callback.push(callback)}};World2.prototype.findNewContacts=function(){var _this=this;this.m_broadPhase.updatePairs((function(proxyA,proxyB){return _this.createContact(proxyA,proxyB)}))};World2.prototype.createContact=function(proxyA,proxyB){var fixtureA=proxyA.fixture;var fixtureB=proxyB.fixture;var indexA=proxyA.childIndex;var indexB=proxyB.childIndex;var bodyA=fixtureA.getBody();var bodyB=fixtureB.getBody();if(bodyA==bodyB){return}var edge=bodyB.getContactList();while(edge){if(edge.other==bodyA){var fA=edge.contact.getFixtureA();var fB=edge.contact.getFixtureB();var iA=edge.contact.getChildIndexA();var iB=edge.contact.getChildIndexB();if(fA==fixtureA&&fB==fixtureB&&iA==indexA&&iB==indexB){return}if(fA==fixtureB&&fB==fixtureA&&iA==indexB&&iB==indexA){return}}edge=edge.next}if(bodyB.shouldCollide(bodyA)==false){return}if(fixtureB.shouldCollide(fixtureA)==false){return}var contact=Contact.create(fixtureA,indexA,fixtureB,indexB);if(contact==null){return}contact.m_prev=null;if(this.m_contactList!=null){contact.m_next=this.m_contactList;this.m_contactList.m_prev=contact}this.m_contactList=contact;++this.m_contactCount};World2.prototype.updateContacts=function(){var c2;var next_c=this.m_contactList;while(c2=next_c){next_c=c2.getNext();var fixtureA=c2.getFixtureA();var fixtureB=c2.getFixtureB();var indexA=c2.getChildIndexA();var indexB=c2.getChildIndexB();var bodyA=fixtureA.getBody();var bodyB=fixtureB.getBody();if(c2.m_filterFlag){if(bodyB.shouldCollide(bodyA)==false){this.destroyContact(c2);continue}if(fixtureB.shouldCollide(fixtureA)==false){this.destroyContact(c2);continue}c2.m_filterFlag=false}var activeA=bodyA.isAwake()&&!bodyA.isStatic();var activeB=bodyB.isAwake()&&!bodyB.isStatic();if(activeA==false&&activeB==false){continue}var proxyIdA=fixtureA.m_proxies[indexA].proxyId;var proxyIdB=fixtureB.m_proxies[indexB].proxyId;var overlap=this.m_broadPhase.testOverlap(proxyIdA,proxyIdB);if(overlap==false){this.destroyContact(c2);continue}c2.update(this)}};World2.prototype.destroyContact=function(contact){if(contact.m_prev){contact.m_prev.m_next=contact.m_next}if(contact.m_next){contact.m_next.m_prev=contact.m_prev}if(contact==this.m_contactList){this.m_contactList=contact.m_next}Contact.destroy(contact,this);--this.m_contactCount};World2.prototype.on=function(name,listener){if(typeof name!=="string"||typeof listener!=="function"){return this}if(!this._listeners){this._listeners={}}if(!this._listeners[name]){this._listeners[name]=[]}this._listeners[name].push(listener);return this};World2.prototype.off=function(name,listener){if(typeof name!=="string"||typeof listener!=="function"){return this}var listeners=this._listeners&&this._listeners[name];if(!listeners||!listeners.length){return this}var index=listeners.indexOf(listener);if(index>=0){listeners.splice(index,1)}return this};World2.prototype.publish=function(name,arg1,arg2,arg3){var listeners=this._listeners&&this._listeners[name];if(!listeners||!listeners.length){return 0}for(var l=0;l<listeners.length;l++){listeners[l].call(this,arg1,arg2,arg3)}return listeners.length};World2.prototype.beginContact=function(contact){this.publish("begin-contact",contact)};World2.prototype.endContact=function(contact){this.publish("end-contact",contact)};World2.prototype.preSolve=function(contact,oldManifold2){this.publish("pre-solve",contact,oldManifold2)};World2.prototype.postSolve=function(contact,impulse){this.publish("post-solve",contact,impulse)};return World2}();var Vec3=function(){function Vec32(x2,y,z){if(!(this instanceof Vec32)){return new Vec32(x2,y,z)}if(typeof x2==="undefined"){this.x=0;this.y=0;this.z=0}else if(typeof x2==="object"){this.x=x2.x;this.y=x2.y;this.z=x2.z}else{this.x=x2;this.y=y;this.z=z}}Vec32.prototype._serialize=function(){return{x:this.x,y:this.y,z:this.z}};Vec32._deserialize=function(data){var obj=Object.create(Vec32.prototype);obj.x=data.x;obj.y=data.y;obj.z=data.z;return obj};Vec32.neo=function(x2,y,z){var obj=Object.create(Vec32.prototype);obj.x=x2;obj.y=y;obj.z=z;return obj};Vec32.zero=function(){var obj=Object.create(Vec32.prototype);obj.x=0;obj.y=0;obj.z=0;return obj};Vec32.clone=function(v3){return Vec32.neo(v3.x,v3.y,v3.z)};Vec32.prototype.toString=function(){return JSON.stringify(this)};Vec32.isValid=function(obj){if(obj===null||typeof obj==="undefined"){return false}return Number.isFinite(obj.x)&&Number.isFinite(obj.y)&&Number.isFinite(obj.z)};Vec32.assert=function(o){};Vec32.prototype.setZero=function(){this.x=0;this.y=0;this.z=0;return this};Vec32.prototype.set=function(x2,y,z){this.x=x2;this.y=y;this.z=z;return this};Vec32.prototype.add=function(w){this.x+=w.x;this.y+=w.y;this.z+=w.z;return this};Vec32.prototype.sub=function(w){this.x-=w.x;this.y-=w.y;this.z-=w.z;return this};Vec32.prototype.mul=function(m){this.x*=m;this.y*=m;this.z*=m;return this};Vec32.areEqual=function(v3,w){return v3===w||typeof v3==="object"&&v3!==null&&typeof w==="object"&&w!==null&&v3.x===w.x&&v3.y===w.y&&v3.z===w.z};Vec32.dot=function(v3,w){return v3.x*w.x+v3.y*w.y+v3.z*w.z};Vec32.cross=function(v3,w){return new Vec32(v3.y*w.z-v3.z*w.y,v3.z*w.x-v3.x*w.z,v3.x*w.y-v3.y*w.x)};Vec32.add=function(v3,w){return new Vec32(v3.x+w.x,v3.y+w.y,v3.z+w.z)};Vec32.sub=function(v3,w){return new Vec32(v3.x-w.x,v3.y-w.y,v3.z-w.z)};Vec32.mul=function(v3,m){return new Vec32(m*v3.x,m*v3.y,m*v3.z)};Vec32.prototype.neg=function(){this.x=-this.x;this.y=-this.y;this.z=-this.z;return this};Vec32.neg=function(v3){return new Vec32(-v3.x,-v3.y,-v3.z)};return Vec32}();var v1$2=vec2(0,0);var v2$1=vec2(0,0);var EdgeShape=function(_super){__extends(EdgeShape2,_super);function EdgeShape2(v122,v22){var _this=this;if(!(_this instanceof EdgeShape2)){return new EdgeShape2(v122,v22)}_this=_super.call(this)||this;_this.m_type=EdgeShape2.TYPE;_this.m_radius=SettingsInternal.polygonRadius;_this.m_vertex1=v122?Vec2.clone(v122):Vec2.zero();_this.m_vertex2=v22?Vec2.clone(v22):Vec2.zero();_this.m_vertex0=Vec2.zero();_this.m_vertex3=Vec2.zero();_this.m_hasVertex0=false;_this.m_hasVertex3=false;return _this}EdgeShape2.prototype._serialize=function(){return{type:this.m_type,vertex1:this.m_vertex1,vertex2:this.m_vertex2,vertex0:this.m_vertex0,vertex3:this.m_vertex3,hasVertex0:this.m_hasVertex0,hasVertex3:this.m_hasVertex3}};EdgeShape2._deserialize=function(data){var shape=new EdgeShape2(data.vertex1,data.vertex2);if(shape.m_hasVertex0){shape.setPrevVertex(data.vertex0)}if(shape.m_hasVertex3){shape.setNextVertex(data.vertex3)}return shape};EdgeShape2.prototype._reset=function(){};EdgeShape2.prototype.getRadius=function(){return this.m_radius};EdgeShape2.prototype.getType=function(){return this.m_type};EdgeShape2.prototype.setNext=function(v3){return this.setNextVertex(v3)};EdgeShape2.prototype.setNextVertex=function(v3){if(v3){this.m_vertex3.setVec2(v3);this.m_hasVertex3=true}else{this.m_vertex3.setZero();this.m_hasVertex3=false}return this};EdgeShape2.prototype.getNextVertex=function(){return this.m_vertex3};EdgeShape2.prototype.setPrev=function(v3){return this.setPrevVertex(v3)};EdgeShape2.prototype.setPrevVertex=function(v3){if(v3){this.m_vertex0.setVec2(v3);this.m_hasVertex0=true}else{this.m_vertex0.setZero();this.m_hasVertex0=false}return this};EdgeShape2.prototype.getPrevVertex=function(){return this.m_vertex0};EdgeShape2.prototype._set=function(v122,v22){this.m_vertex1.setVec2(v122);this.m_vertex2.setVec2(v22);this.m_hasVertex0=false;this.m_hasVertex3=false;return this};EdgeShape2.prototype._clone=function(){var clone=new EdgeShape2;clone.m_type=this.m_type;clone.m_radius=this.m_radius;clone.m_vertex1.setVec2(this.m_vertex1);clone.m_vertex2.setVec2(this.m_vertex2);clone.m_vertex0.setVec2(this.m_vertex0);clone.m_vertex3.setVec2(this.m_vertex3);clone.m_hasVertex0=this.m_hasVertex0;clone.m_hasVertex3=this.m_hasVertex3;return clone};EdgeShape2.prototype.getChildCount=function(){return 1};EdgeShape2.prototype.testPoint=function(xf2,p){return false};EdgeShape2.prototype.rayCast=function(output2,input2,xf2,childIndex){var p1=Rot.mulTVec2(xf2.q,Vec2.sub(input2.p1,xf2.p));var p2=Rot.mulTVec2(xf2.q,Vec2.sub(input2.p2,xf2.p));var d2=Vec2.sub(p2,p1);var v122=this.m_vertex1;var v22=this.m_vertex2;var e3=Vec2.sub(v22,v122);var normal3=Vec2.neo(e3.y,-e3.x);normal3.normalize();var numerator=Vec2.dot(normal3,Vec2.sub(v122,p1));var denominator=Vec2.dot(normal3,d2);if(denominator==0){return false}var t=numerator/denominator;if(t<0||input2.maxFraction<t){return false}var q=Vec2.add(p1,Vec2.mulNumVec2(t,d2));var r=Vec2.sub(v22,v122);var rr=Vec2.dot(r,r);if(rr==0){return false}var s2=Vec2.dot(Vec2.sub(q,v122),r)/rr;if(s2<0||1<s2){return false}output2.fraction=t;if(numerator>0){output2.normal=Rot.mulVec2(xf2.q,normal3).neg()}else{output2.normal=Rot.mulVec2(xf2.q,normal3)}return true};EdgeShape2.prototype.computeAABB=function(aabb,xf2,childIndex){transformVec2(v1$2,xf2,this.m_vertex1);transformVec2(v2$1,xf2,this.m_vertex2);AABB.combinePoints(aabb,v1$2,v2$1);AABB.extend(aabb,this.m_radius)};EdgeShape2.prototype.computeMass=function(massData,density){massData.mass=0;combine2Vec2(massData.center,.5,this.m_vertex1,.5,this.m_vertex2);massData.I=0};EdgeShape2.prototype.computeDistanceProxy=function(proxy){proxy.m_vertices[0]=this.m_vertex1;proxy.m_vertices[1]=this.m_vertex2;proxy.m_vertices.length=2;proxy.m_count=2;proxy.m_radius=this.m_radius};EdgeShape2.TYPE="edge";return EdgeShape2}(Shape);var v1$1=vec2(0,0);var v2=vec2(0,0);var ChainShape=function(_super){__extends(ChainShape2,_super);function ChainShape2(vertices,loop){var _this=this;if(!(_this instanceof ChainShape2)){return new ChainShape2(vertices,loop)}_this=_super.call(this)||this;_this.m_type=ChainShape2.TYPE;_this.m_radius=SettingsInternal.polygonRadius;_this.m_vertices=[];_this.m_count=0;_this.m_prevVertex=null;_this.m_nextVertex=null;_this.m_hasPrevVertex=false;_this.m_hasNextVertex=false;_this.m_isLoop=!!loop;if(vertices&&vertices.length){if(loop){_this._createLoop(vertices)}else{_this._createChain(vertices)}}return _this}ChainShape2.prototype._serialize=function(){var data={type:this.m_type,vertices:this.m_isLoop?this.m_vertices.slice(0,this.m_vertices.length-1):this.m_vertices,isLoop:this.m_isLoop,hasPrevVertex:this.m_hasPrevVertex,hasNextVertex:this.m_hasNextVertex,prevVertex:null,nextVertex:null};if(this.m_prevVertex){data.prevVertex=this.m_prevVertex}if(this.m_nextVertex){data.nextVertex=this.m_nextVertex}return data};ChainShape2._deserialize=function(data,fixture,restore){var vertices=[];if(data.vertices){for(var i=0;i<data.vertices.length;i++){vertices.push(restore(Vec2,data.vertices[i]))}}var shape=new ChainShape2(vertices,data.isLoop);if(data.prevVertex){shape.setPrevVertex(data.prevVertex)}if(data.nextVertex){shape.setNextVertex(data.nextVertex)}return shape};ChainShape2.prototype.getType=function(){return this.m_type};ChainShape2.prototype.getRadius=function(){return this.m_radius};ChainShape2.prototype._createLoop=function(vertices){if(vertices.length<3){return}var i;this.m_vertices=[];this.m_count=vertices.length+1;for(var i=0;i<vertices.length;++i){this.m_vertices[i]=Vec2.clone(vertices[i])}this.m_vertices[vertices.length]=Vec2.clone(vertices[0]);this.m_prevVertex=this.m_vertices[this.m_count-2];this.m_nextVertex=this.m_vertices[1];this.m_hasPrevVertex=true;this.m_hasNextVertex=true;return this};ChainShape2.prototype._createChain=function(vertices){var i;this.m_vertices=[];this.m_count=vertices.length;for(var i=0;i<vertices.length;++i){this.m_vertices[i]=Vec2.clone(vertices[i])}this.m_prevVertex=null;this.m_nextVertex=null;this.m_hasPrevVertex=false;this.m_hasNextVertex=false;return this};ChainShape2.prototype._reset=function(){if(this.m_isLoop){this._createLoop(this.m_vertices.slice(0,this.m_vertices.length-1))}else{this._createChain(this.m_vertices)}};ChainShape2.prototype.setPrevVertex=function(prevVertex){this.m_prevVertex=prevVertex;this.m_hasPrevVertex=true};ChainShape2.prototype.getPrevVertex=function(){return this.m_prevVertex};ChainShape2.prototype.setNextVertex=function(nextVertex){this.m_nextVertex=nextVertex;this.m_hasNextVertex=true};ChainShape2.prototype.getNextVertex=function(){return this.m_nextVertex};ChainShape2.prototype._clone=function(){var clone=new ChainShape2;clone._createChain(this.m_vertices);clone.m_type=this.m_type;clone.m_radius=this.m_radius;clone.m_prevVertex=this.m_prevVertex;clone.m_nextVertex=this.m_nextVertex;clone.m_hasPrevVertex=this.m_hasPrevVertex;clone.m_hasNextVertex=this.m_hasNextVertex;return clone};ChainShape2.prototype.getChildCount=function(){return this.m_count-1};ChainShape2.prototype.getChildEdge=function(edge,childIndex){edge.m_type=EdgeShape.TYPE;edge.m_radius=this.m_radius;edge.m_vertex1=this.m_vertices[childIndex];edge.m_vertex2=this.m_vertices[childIndex+1];if(childIndex>0){edge.m_vertex0=this.m_vertices[childIndex-1];edge.m_hasVertex0=true}else{edge.m_vertex0=this.m_prevVertex;edge.m_hasVertex0=this.m_hasPrevVertex}if(childIndex<this.m_count-2){edge.m_vertex3=this.m_vertices[childIndex+2];edge.m_hasVertex3=true}else{edge.m_vertex3=this.m_nextVertex;edge.m_hasVertex3=this.m_hasNextVertex}};ChainShape2.prototype.getVertex=function(index){if(index<this.m_count){return this.m_vertices[index]}else{return this.m_vertices[0]}};ChainShape2.prototype.isLoop=function(){return this.m_isLoop};ChainShape2.prototype.testPoint=function(xf2,p){return false};ChainShape2.prototype.rayCast=function(output2,input2,xf2,childIndex){var edgeShape=new EdgeShape(this.getVertex(childIndex),this.getVertex(childIndex+1));return edgeShape.rayCast(output2,input2,xf2,0)};ChainShape2.prototype.computeAABB=function(aabb,xf2,childIndex){transformVec2(v1$1,xf2,this.getVertex(childIndex));transformVec2(v2,xf2,this.getVertex(childIndex+1));AABB.combinePoints(aabb,v1$1,v2)};ChainShape2.prototype.computeMass=function(massData,density){massData.mass=0;zeroVec2(massData.center);massData.I=0};ChainShape2.prototype.computeDistanceProxy=function(proxy,childIndex){proxy.m_vertices[0]=this.getVertex(childIndex);proxy.m_vertices[1]=this.getVertex(childIndex+1);proxy.m_count=2;proxy.m_radius=this.m_radius};ChainShape2.TYPE="chain";return ChainShape2}(Shape);var math_max$1=Math.max;var math_min$3=Math.min;var temp$1=vec2(0,0);var e$1=vec2(0,0);var e1$1=vec2(0,0);var e2$1=vec2(0,0);var center=vec2(0,0);var s=vec2(0,0);var PolygonShape=function(_super){__extends(PolygonShape2,_super);function PolygonShape2(vertices){var _this=this;if(!(_this instanceof PolygonShape2)){return new PolygonShape2(vertices)}_this=_super.call(this)||this;_this.m_type=PolygonShape2.TYPE;_this.m_radius=SettingsInternal.polygonRadius;_this.m_centroid=Vec2.zero();_this.m_vertices=[];_this.m_normals=[];_this.m_count=0;if(vertices&&vertices.length){_this._set(vertices)}return _this}PolygonShape2.prototype._serialize=function(){return{type:this.m_type,vertices:this.m_vertices}};PolygonShape2._deserialize=function(data,fixture,restore){var vertices=[];if(data.vertices){for(var i=0;i<data.vertices.length;i++){vertices.push(restore(Vec2,data.vertices[i]))}}var shape=new PolygonShape2(vertices);return shape};PolygonShape2.prototype.getType=function(){return this.m_type};PolygonShape2.prototype.getRadius=function(){return this.m_radius};PolygonShape2.prototype._clone=function(){var clone=new PolygonShape2;clone.m_type=this.m_type;clone.m_radius=this.m_radius;clone.m_count=this.m_count;clone.m_centroid.setVec2(this.m_centroid);for(var i=0;i<this.m_count;i++){clone.m_vertices.push(this.m_vertices[i].clone())}for(var i=0;i<this.m_normals.length;i++){clone.m_normals.push(this.m_normals[i].clone())}return clone};PolygonShape2.prototype.getChildCount=function(){return 1};PolygonShape2.prototype._reset=function(){this._set(this.m_vertices)};PolygonShape2.prototype._set=function(vertices){if(vertices.length<3){this._setAsBox(1,1);return}var n2=math_min$3(vertices.length,SettingsInternal.maxPolygonVertices);var ps=[];for(var i=0;i<n2;++i){var v3=vertices[i];var unique=true;for(var j=0;j<ps.length;++j){if(Vec2.distanceSquared(v3,ps[j])<.25*SettingsInternal.linearSlopSquared){unique=false;break}}if(unique){ps.push(Vec2.clone(v3))}}n2=ps.length;if(n2<3){this._setAsBox(1,1);return}var i0=0;var x0=ps[0].x;for(var i=1;i<n2;++i){var x2=ps[i].x;if(x2>x0||x2===x0&&ps[i].y<ps[i0].y){i0=i;x0=x2}}var hull=[];var m=0;var ih=i0;while(true){hull[m]=ih;var ie2=0;for(var j=1;j<n2;++j){if(ie2===ih){ie2=j;continue}var r=Vec2.sub(ps[ie2],ps[hull[m]]);var v3=Vec2.sub(ps[j],ps[hull[m]]);var c2=Vec2.crossVec2Vec2(r,v3);if(c2<0){ie2=j}if(c2===0&&v3.lengthSquared()>r.lengthSquared()){ie2=j}}++m;ih=ie2;if(ie2===i0){break}}if(m<3){this._setAsBox(1,1);return}this.m_count=m;this.m_vertices=[];for(var i=0;i<m;++i){this.m_vertices[i]=ps[hull[i]]}for(var i=0;i<m;++i){var i1=i;var i2=i+1<m?i+1:0;var edge=Vec2.sub(this.m_vertices[i2],this.m_vertices[i1]);this.m_normals[i]=Vec2.crossVec2Num(edge,1);this.m_normals[i].normalize()}this.m_centroid=computeCentroid(this.m_vertices,m)};PolygonShape2.prototype._setAsBox=function(hx,hy,center2,angle){this.m_vertices[0]=Vec2.neo(hx,-hy);this.m_vertices[1]=Vec2.neo(hx,hy);this.m_vertices[2]=Vec2.neo(-hx,hy);this.m_vertices[3]=Vec2.neo(-hx,-hy);this.m_normals[0]=Vec2.neo(1,0);this.m_normals[1]=Vec2.neo(0,1);this.m_normals[2]=Vec2.neo(-1,0);this.m_normals[3]=Vec2.neo(0,-1);this.m_count=4;if(center2&&Vec2.isValid(center2)){angle=angle||0;copyVec2(this.m_centroid,center2);var xf2=Transform.identity();xf2.p.setVec2(center2);xf2.q.setAngle(angle);for(var i=0;i<this.m_count;++i){this.m_vertices[i]=Transform.mulVec2(xf2,this.m_vertices[i]);this.m_normals[i]=Rot.mulVec2(xf2.q,this.m_normals[i])}}};PolygonShape2.prototype.testPoint=function(xf2,p){var pLocal=detransformVec2(temp$1,xf2,p);for(var i=0;i<this.m_count;++i){var dot=dotVec2(this.m_normals[i],pLocal)-dotVec2(this.m_normals[i],this.m_vertices[i]);if(dot>0){return false}}return true};PolygonShape2.prototype.rayCast=function(output2,input2,xf2,childIndex){var p1=Rot.mulTVec2(xf2.q,Vec2.sub(input2.p1,xf2.p));var p2=Rot.mulTVec2(xf2.q,Vec2.sub(input2.p2,xf2.p));var d2=Vec2.sub(p2,p1);var lower=0;var upper=input2.maxFraction;var index=-1;for(var i=0;i<this.m_count;++i){var numerator=Vec2.dot(this.m_normals[i],Vec2.sub(this.m_vertices[i],p1));var denominator=Vec2.dot(this.m_normals[i],d2);if(denominator==0){if(numerator<0){return false}}else{if(denominator<0&&numerator<lower*denominator){lower=numerator/denominator;index=i}else if(denominator>0&&numerator<upper*denominator){upper=numerator/denominator}}if(upper<lower){return false}}if(index>=0){output2.fraction=lower;output2.normal=Rot.mulVec2(xf2.q,this.m_normals[index]);return true}return false};PolygonShape2.prototype.computeAABB=function(aabb,xf2,childIndex){var minX=Infinity;var minY=Infinity;var maxX=-Infinity;var maxY=-Infinity;for(var i=0;i<this.m_count;++i){var v3=transformVec2(temp$1,xf2,this.m_vertices[i]);minX=math_min$3(minX,v3.x);maxX=math_max$1(maxX,v3.x);minY=math_min$3(minY,v3.y);maxY=math_max$1(maxY,v3.y)}setVec2(aabb.lowerBound,minX-this.m_radius,minY-this.m_radius);setVec2(aabb.upperBound,maxX+this.m_radius,maxY+this.m_radius)};PolygonShape2.prototype.computeMass=function(massData,density){zeroVec2(center);var area=0;var I=0;zeroVec2(s);for(var i=0;i<this.m_count;++i){plusVec2(s,this.m_vertices[i])}scaleVec2(s,1/this.m_count,s);var k_inv3=1/3;for(var i=0;i<this.m_count;++i){subVec2(e1$1,this.m_vertices[i],s);if(i+1<this.m_count){subVec2(e2$1,this.m_vertices[i+1],s)}else{subVec2(e2$1,this.m_vertices[0],s)}var D=crossVec2Vec2(e1$1,e2$1);var triangleArea=.5*D;area+=triangleArea;combine2Vec2(temp$1,triangleArea*k_inv3,e1$1,triangleArea*k_inv3,e2$1);plusVec2(center,temp$1);var ex1=e1$1.x;var ey1=e1$1.y;var ex2=e2$1.x;var ey2=e2$1.y;var intx2=ex1*ex1+ex2*ex1+ex2*ex2;var inty2=ey1*ey1+ey2*ey1+ey2*ey2;I+=.25*k_inv3*D*(intx2+inty2)}massData.mass=density*area;scaleVec2(center,1/area,center);addVec2(massData.center,center,s);massData.I=density*I;massData.I+=massData.mass*(dotVec2(massData.center,massData.center)-dotVec2(center,center))};PolygonShape2.prototype.validate=function(){for(var i=0;i<this.m_count;++i){var i1=i;var i2=i<this.m_count-1?i1+1:0;var p=this.m_vertices[i1];subVec2(e$1,this.m_vertices[i2],p);for(var j=0;j<this.m_count;++j){if(j==i1||j==i2){continue}var c2=crossVec2Vec2(e$1,subVec2(temp$1,this.m_vertices[j],p));if(c2<0){return false}}}return true};PolygonShape2.prototype.computeDistanceProxy=function(proxy){for(var i=0;i<this.m_count;++i){proxy.m_vertices[i]=this.m_vertices[i]}proxy.m_vertices.length=this.m_count;proxy.m_count=this.m_count;proxy.m_radius=this.m_radius};PolygonShape2.TYPE="polygon";return PolygonShape2}(Shape);function computeCentroid(vs,count){var c2=Vec2.zero();var area=0;var pRef=Vec2.zero();var i;var inv3=1/3;for(var i=0;i<count;++i){var p1=pRef;var p2=vs[i];var p3=i+1<count?vs[i+1]:vs[0];var e1_1=Vec2.sub(p2,p1);var e2_1=Vec2.sub(p3,p1);var D=Vec2.crossVec2Vec2(e1_1,e2_1);var triangleArea=.5*D;area+=triangleArea;combine3Vec2(temp$1,1,p1,1,p2,1,p3);plusScaleVec2(c2,triangleArea*inv3,temp$1)}c2.mul(1/area);return c2}var math_sqrt=Math.sqrt;var math_PI$4=Math.PI;var temp=vec2(0,0);var CircleShape=function(_super){__extends(CircleShape2,_super);function CircleShape2(a2,b2){var _this=this;if(!(_this instanceof CircleShape2)){return new CircleShape2(a2,b2)}_this=_super.call(this)||this;_this.m_type=CircleShape2.TYPE;_this.m_p=Vec2.zero();_this.m_radius=1;if(typeof a2==="object"&&Vec2.isValid(a2)){_this.m_p.setVec2(a2);if(typeof b2==="number"){_this.m_radius=b2}}else if(typeof a2==="number"){_this.m_radius=a2}return _this}CircleShape2.prototype._serialize=function(){return{type:this.m_type,p:this.m_p,radius:this.m_radius}};CircleShape2._deserialize=function(data){return new CircleShape2(data.p,data.radius)};CircleShape2.prototype._reset=function(){};CircleShape2.prototype.getType=function(){return this.m_type};CircleShape2.prototype.getRadius=function(){return this.m_radius};CircleShape2.prototype.getCenter=function(){return this.m_p};CircleShape2.prototype._clone=function(){var clone=new CircleShape2;clone.m_type=this.m_type;clone.m_radius=this.m_radius;clone.m_p=this.m_p.clone();return clone};CircleShape2.prototype.getChildCount=function(){return 1};CircleShape2.prototype.testPoint=function(xf2,p){var center2=transformVec2(temp,xf2,this.m_p);return distSqrVec2(p,center2)<=this.m_radius*this.m_radius};CircleShape2.prototype.rayCast=function(output2,input2,xf2,childIndex){var position=Vec2.add(xf2.p,Rot.mulVec2(xf2.q,this.m_p));var s2=Vec2.sub(input2.p1,position);var b2=Vec2.dot(s2,s2)-this.m_radius*this.m_radius;var r=Vec2.sub(input2.p2,input2.p1);var c2=Vec2.dot(s2,r);var rr=Vec2.dot(r,r);var sigma=c2*c2-rr*b2;if(sigma<0||rr<EPSILON){return false}var a2=-(c2+math_sqrt(sigma));if(0<=a2&&a2<=input2.maxFraction*rr){a2/=rr;output2.fraction=a2;output2.normal=Vec2.add(s2,Vec2.mulNumVec2(a2,r));output2.normal.normalize();return true}return false};CircleShape2.prototype.computeAABB=function(aabb,xf2,childIndex){var p=transformVec2(temp,xf2,this.m_p);setVec2(aabb.lowerBound,p.x-this.m_radius,p.y-this.m_radius);setVec2(aabb.upperBound,p.x+this.m_radius,p.y+this.m_radius)};CircleShape2.prototype.computeMass=function(massData,density){massData.mass=density*math_PI$4*this.m_radius*this.m_radius;copyVec2(massData.center,this.m_p);massData.I=massData.mass*(.5*this.m_radius*this.m_radius+lengthSqrVec2(this.m_p))};CircleShape2.prototype.computeDistanceProxy=function(proxy){proxy.m_vertices[0]=this.m_p;proxy.m_vertices.length=1;proxy.m_count=1;proxy.m_radius=this.m_radius};CircleShape2.TYPE="circle";return CircleShape2}(Shape);var math_abs$5=Math.abs;var math_PI$3=Math.PI;var DEFAULTS$a={frequencyHz:0,dampingRatio:0};var DistanceJoint=function(_super){__extends(DistanceJoint2,_super);function DistanceJoint2(def,bodyA,bodyB,anchorA,anchorB){var _this=this;if(!(_this instanceof DistanceJoint2)){return new DistanceJoint2(def,bodyA,bodyB,anchorA,anchorB)}if(bodyB&&anchorA&&"m_type"in anchorA&&"x"in bodyB&&"y"in bodyB){var temp3=bodyB;bodyB=anchorA;anchorA=temp3}def=options(def,DEFAULTS$a);_this=_super.call(this,def,bodyA,bodyB)||this;bodyA=_this.m_bodyA;bodyB=_this.m_bodyB;_this.m_type=DistanceJoint2.TYPE;_this.m_localAnchorA=Vec2.clone(anchorA?bodyA.getLocalPoint(anchorA):def.localAnchorA||Vec2.zero());_this.m_localAnchorB=Vec2.clone(anchorB?bodyB.getLocalPoint(anchorB):def.localAnchorB||Vec2.zero());_this.m_length=Number.isFinite(def.length)?def.length:Vec2.distance(bodyA.getWorldPoint(_this.m_localAnchorA),bodyB.getWorldPoint(_this.m_localAnchorB));_this.m_frequencyHz=def.frequencyHz;_this.m_dampingRatio=def.dampingRatio;_this.m_impulse=0;_this.m_gamma=0;_this.m_bias=0;return _this}DistanceJoint2.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,length:this.m_length,impulse:this.m_impulse,gamma:this.m_gamma,bias:this.m_bias}};DistanceJoint2._deserialize=function(data,world,restore){data=__assign({},data);data.bodyA=restore(Body,data.bodyA,world);data.bodyB=restore(Body,data.bodyB,world);var joint=new DistanceJoint2(data);return joint};DistanceJoint2.prototype._reset=function(def){if(def.anchorA){this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(def.anchorA))}else if(def.localAnchorA){this.m_localAnchorA.setVec2(def.localAnchorA)}if(def.anchorB){this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(def.anchorB))}else if(def.localAnchorB){this.m_localAnchorB.setVec2(def.localAnchorB)}if(def.length>0){this.m_length=+def.length}else if(def.length<0);else if(def.anchorA||def.anchorA||def.anchorA||def.anchorA){this.m_length=Vec2.distance(this.m_bodyA.getWorldPoint(this.m_localAnchorA),this.m_bodyB.getWorldPoint(this.m_localAnchorB))}if(Number.isFinite(def.frequencyHz)){this.m_frequencyHz=def.frequencyHz}if(Number.isFinite(def.dampingRatio)){this.m_dampingRatio=def.dampingRatio}};DistanceJoint2.prototype.getLocalAnchorA=function(){return this.m_localAnchorA};DistanceJoint2.prototype.getLocalAnchorB=function(){return this.m_localAnchorB};DistanceJoint2.prototype.setLength=function(length){this.m_length=length};DistanceJoint2.prototype.getLength=function(){return this.m_length};DistanceJoint2.prototype.setFrequency=function(hz){this.m_frequencyHz=hz};DistanceJoint2.prototype.getFrequency=function(){return this.m_frequencyHz};DistanceJoint2.prototype.setDampingRatio=function(ratio){this.m_dampingRatio=ratio};DistanceJoint2.prototype.getDampingRatio=function(){return this.m_dampingRatio};DistanceJoint2.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)};DistanceJoint2.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)};DistanceJoint2.prototype.getReactionForce=function(inv_dt){return Vec2.mulNumVec2(this.m_impulse,this.m_u).mul(inv_dt)};DistanceJoint2.prototype.getReactionTorque=function(inv_dt){return 0};DistanceJoint2.prototype.initVelocityConstraints=function(step){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter;this.m_localCenterB=this.m_bodyB.m_sweep.localCenter;this.m_invMassA=this.m_bodyA.m_invMass;this.m_invMassB=this.m_bodyB.m_invMass;this.m_invIA=this.m_bodyA.m_invI;this.m_invIB=this.m_bodyB.m_invI;var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var qA=Rot.neo(aA);var qB=Rot.neo(aB);this.m_rA=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));this.m_rB=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));this.m_u=Vec2.sub(Vec2.add(cB2,this.m_rB),Vec2.add(cA2,this.m_rA));var length=this.m_u.length();if(length>SettingsInternal.linearSlop){this.m_u.mul(1/length)}else{this.m_u.setNum(0,0)}var crAu=Vec2.crossVec2Vec2(this.m_rA,this.m_u);var crBu=Vec2.crossVec2Vec2(this.m_rB,this.m_u);var invMass=this.m_invMassA+this.m_invIA*crAu*crAu+this.m_invMassB+this.m_invIB*crBu*crBu;this.m_mass=invMass!=0?1/invMass:0;if(this.m_frequencyHz>0){var C=length-this.m_length;var omega=2*math_PI$3*this.m_frequencyHz;var d2=2*this.m_mass*this.m_dampingRatio*omega;var k=this.m_mass*omega*omega;var h=step.dt;this.m_gamma=h*(d2+h*k);this.m_gamma=this.m_gamma!=0?1/this.m_gamma:0;this.m_bias=C*h*k*this.m_gamma;invMass+=this.m_gamma;this.m_mass=invMass!=0?1/invMass:0}else{this.m_gamma=0;this.m_bias=0}if(step.warmStarting){this.m_impulse*=step.dtRatio;var P3=Vec2.mulNumVec2(this.m_impulse,this.m_u);vA2.subMul(this.m_invMassA,P3);wA-=this.m_invIA*Vec2.crossVec2Vec2(this.m_rA,P3);vB2.addMul(this.m_invMassB,P3);wB+=this.m_invIB*Vec2.crossVec2Vec2(this.m_rB,P3)}else{this.m_impulse=0}this.m_bodyA.c_velocity.v.setVec2(vA2);this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v.setVec2(vB2);this.m_bodyB.c_velocity.w=wB};DistanceJoint2.prototype.solveVelocityConstraints=function(step){var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var vpA=Vec2.add(vA2,Vec2.crossNumVec2(wA,this.m_rA));var vpB=Vec2.add(vB2,Vec2.crossNumVec2(wB,this.m_rB));var Cdot=Vec2.dot(this.m_u,vpB)-Vec2.dot(this.m_u,vpA);var impulse=-this.m_mass*(Cdot+this.m_bias+this.m_gamma*this.m_impulse);this.m_impulse+=impulse;var P3=Vec2.mulNumVec2(impulse,this.m_u);vA2.subMul(this.m_invMassA,P3);wA-=this.m_invIA*Vec2.crossVec2Vec2(this.m_rA,P3);vB2.addMul(this.m_invMassB,P3);wB+=this.m_invIB*Vec2.crossVec2Vec2(this.m_rB,P3);this.m_bodyA.c_velocity.v.setVec2(vA2);this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v.setVec2(vB2);this.m_bodyB.c_velocity.w=wB};DistanceJoint2.prototype.solvePositionConstraints=function(step){if(this.m_frequencyHz>0){return true}var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var qA=Rot.neo(aA);var qB=Rot.neo(aB);var rA2=Rot.mulSub(qA,this.m_localAnchorA,this.m_localCenterA);var rB2=Rot.mulSub(qB,this.m_localAnchorB,this.m_localCenterB);var u=Vec2.sub(Vec2.add(cB2,rB2),Vec2.add(cA2,rA2));var length=u.normalize();var C=clamp(length-this.m_length,-SettingsInternal.maxLinearCorrection,SettingsInternal.maxLinearCorrection);var impulse=-this.m_mass*C;var P3=Vec2.mulNumVec2(impulse,u);cA2.subMul(this.m_invMassA,P3);aA-=this.m_invIA*Vec2.crossVec2Vec2(rA2,P3);cB2.addMul(this.m_invMassB,P3);aB+=this.m_invIB*Vec2.crossVec2Vec2(rB2,P3);this.m_bodyA.c_position.c.setVec2(cA2);this.m_bodyA.c_position.a=aA;this.m_bodyB.c_position.c.setVec2(cB2);this.m_bodyB.c_position.a=aB;return math_abs$5(C)<SettingsInternal.linearSlop};DistanceJoint2.TYPE="distance-joint";return DistanceJoint2}(Joint);var DEFAULTS$9={maxForce:0,maxTorque:0};var FrictionJoint=function(_super){__extends(FrictionJoint2,_super);function FrictionJoint2(def,bodyA,bodyB,anchor){var _this=this;if(!(_this instanceof FrictionJoint2)){return new FrictionJoint2(def,bodyA,bodyB,anchor)}def=options(def,DEFAULTS$9);_this=_super.call(this,def,bodyA,bodyB)||this;bodyA=_this.m_bodyA;bodyB=_this.m_bodyB;_this.m_type=FrictionJoint2.TYPE;_this.m_localAnchorA=Vec2.clone(anchor?bodyA.getLocalPoint(anchor):def.localAnchorA||Vec2.zero());_this.m_localAnchorB=Vec2.clone(anchor?bodyB.getLocalPoint(anchor):def.localAnchorB||Vec2.zero());_this.m_linearImpulse=Vec2.zero();_this.m_angularImpulse=0;_this.m_maxForce=def.maxForce;_this.m_maxTorque=def.maxTorque;return _this}FrictionJoint2.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,maxForce:this.m_maxForce,maxTorque:this.m_maxTorque,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB}};FrictionJoint2._deserialize=function(data,world,restore){data=__assign({},data);data.bodyA=restore(Body,data.bodyA,world);data.bodyB=restore(Body,data.bodyB,world);var joint=new FrictionJoint2(data);return joint};FrictionJoint2.prototype._reset=function(def){if(def.anchorA){this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(def.anchorA))}else if(def.localAnchorA){this.m_localAnchorA.setVec2(def.localAnchorA)}if(def.anchorB){this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(def.anchorB))}else if(def.localAnchorB){this.m_localAnchorB.setVec2(def.localAnchorB)}if(Number.isFinite(def.maxForce)){this.m_maxForce=def.maxForce}if(Number.isFinite(def.maxTorque)){this.m_maxTorque=def.maxTorque}};FrictionJoint2.prototype.getLocalAnchorA=function(){return this.m_localAnchorA};FrictionJoint2.prototype.getLocalAnchorB=function(){return this.m_localAnchorB};FrictionJoint2.prototype.setMaxForce=function(force){this.m_maxForce=force};FrictionJoint2.prototype.getMaxForce=function(){return this.m_maxForce};FrictionJoint2.prototype.setMaxTorque=function(torque){this.m_maxTorque=torque};FrictionJoint2.prototype.getMaxTorque=function(){return this.m_maxTorque};FrictionJoint2.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)};FrictionJoint2.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)};FrictionJoint2.prototype.getReactionForce=function(inv_dt){return Vec2.mulNumVec2(inv_dt,this.m_linearImpulse)};FrictionJoint2.prototype.getReactionTorque=function(inv_dt){return inv_dt*this.m_angularImpulse};FrictionJoint2.prototype.initVelocityConstraints=function(step){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter;this.m_localCenterB=this.m_bodyB.m_sweep.localCenter;this.m_invMassA=this.m_bodyA.m_invMass;this.m_invMassB=this.m_bodyB.m_invMass;this.m_invIA=this.m_bodyA.m_invI;this.m_invIB=this.m_bodyB.m_invI;var aA=this.m_bodyA.c_position.a;var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var aB=this.m_bodyB.c_position.a;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var qA=Rot.neo(aA);var qB=Rot.neo(aB);this.m_rA=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));this.m_rB=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var K=new Mat22;K.ex.x=mA+mB+iA*this.m_rA.y*this.m_rA.y+iB*this.m_rB.y*this.m_rB.y;K.ex.y=-iA*this.m_rA.x*this.m_rA.y-iB*this.m_rB.x*this.m_rB.y;K.ey.x=K.ex.y;K.ey.y=mA+mB+iA*this.m_rA.x*this.m_rA.x+iB*this.m_rB.x*this.m_rB.x;this.m_linearMass=K.getInverse();this.m_angularMass=iA+iB;if(this.m_angularMass>0){this.m_angularMass=1/this.m_angularMass}if(step.warmStarting){this.m_linearImpulse.mul(step.dtRatio);this.m_angularImpulse*=step.dtRatio;var P3=Vec2.neo(this.m_linearImpulse.x,this.m_linearImpulse.y);vA2.subMul(mA,P3);wA-=iA*(Vec2.crossVec2Vec2(this.m_rA,P3)+this.m_angularImpulse);vB2.addMul(mB,P3);wB+=iB*(Vec2.crossVec2Vec2(this.m_rB,P3)+this.m_angularImpulse)}else{this.m_linearImpulse.setZero();this.m_angularImpulse=0}this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};FrictionJoint2.prototype.solveVelocityConstraints=function(step){var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var h=step.dt;{var Cdot=wB-wA;var impulse=-this.m_angularMass*Cdot;var oldImpulse=this.m_angularImpulse;var maxImpulse=h*this.m_maxTorque;this.m_angularImpulse=clamp(this.m_angularImpulse+impulse,-maxImpulse,maxImpulse);impulse=this.m_angularImpulse-oldImpulse;wA-=iA*impulse;wB+=iB*impulse}{var Cdot=Vec2.sub(Vec2.add(vB2,Vec2.crossNumVec2(wB,this.m_rB)),Vec2.add(vA2,Vec2.crossNumVec2(wA,this.m_rA)));var impulse=Vec2.neg(Mat22.mulVec2(this.m_linearMass,Cdot));var oldImpulse=this.m_linearImpulse;this.m_linearImpulse.add(impulse);var maxImpulse=h*this.m_maxForce;if(this.m_linearImpulse.lengthSquared()>maxImpulse*maxImpulse){this.m_linearImpulse.normalize();this.m_linearImpulse.mul(maxImpulse)}impulse=Vec2.sub(this.m_linearImpulse,oldImpulse);vA2.subMul(mA,impulse);wA-=iA*Vec2.crossVec2Vec2(this.m_rA,impulse);vB2.addMul(mB,impulse);wB+=iB*Vec2.crossVec2Vec2(this.m_rB,impulse)}this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};FrictionJoint2.prototype.solvePositionConstraints=function(step){return true};FrictionJoint2.TYPE="friction-joint";return FrictionJoint2}(Joint);var Mat33=function(){function Mat332(a2,b2,c2){if(typeof a2==="object"&&a2!==null){this.ex=Vec3.clone(a2);this.ey=Vec3.clone(b2);this.ez=Vec3.clone(c2)}else{this.ex=Vec3.zero();this.ey=Vec3.zero();this.ez=Vec3.zero()}}Mat332.prototype.toString=function(){return JSON.stringify(this)};Mat332.isValid=function(obj){if(obj===null||typeof obj==="undefined"){return false}return Vec3.isValid(obj.ex)&&Vec3.isValid(obj.ey)&&Vec3.isValid(obj.ez)};Mat332.assert=function(o){};Mat332.prototype.setZero=function(){this.ex.setZero();this.ey.setZero();this.ez.setZero();return this};Mat332.prototype.solve33=function(v3){var cross_x=this.ey.y*this.ez.z-this.ey.z*this.ez.y;var cross_y=this.ey.z*this.ez.x-this.ey.x*this.ez.z;var cross_z=this.ey.x*this.ez.y-this.ey.y*this.ez.x;var det=this.ex.x*cross_x+this.ex.y*cross_y+this.ex.z*cross_z;if(det!==0){det=1/det}var r=new Vec3;cross_x=this.ey.y*this.ez.z-this.ey.z*this.ez.y;cross_y=this.ey.z*this.ez.x-this.ey.x*this.ez.z;cross_z=this.ey.x*this.ez.y-this.ey.y*this.ez.x;r.x=det*(v3.x*cross_x+v3.y*cross_y+v3.z*cross_z);cross_x=v3.y*this.ez.z-v3.z*this.ez.y;cross_y=v3.z*this.ez.x-v3.x*this.ez.z;cross_z=v3.x*this.ez.y-v3.y*this.ez.x;r.y=det*(this.ex.x*cross_x+this.ex.y*cross_y+this.ex.z*cross_z);cross_x=this.ey.y*v3.z-this.ey.z*v3.y;cross_y=this.ey.z*v3.x-this.ey.x*v3.z;cross_z=this.ey.x*v3.y-this.ey.y*v3.x;r.z=det*(this.ex.x*cross_x+this.ex.y*cross_y+this.ex.z*cross_z);return r};Mat332.prototype.solve22=function(v3){var a11=this.ex.x;var a12=this.ey.x;var a21=this.ex.y;var a22=this.ey.y;var det=a11*a22-a12*a21;if(det!==0){det=1/det}var r=Vec2.zero();r.x=det*(a22*v3.x-a12*v3.y);r.y=det*(a11*v3.y-a21*v3.x);return r};Mat332.prototype.getInverse22=function(M){var a2=this.ex.x;var b2=this.ey.x;var c2=this.ex.y;var d2=this.ey.y;var det=a2*d2-b2*c2;if(det!==0){det=1/det}M.ex.x=det*d2;M.ey.x=-det*b2;M.ex.z=0;M.ex.y=-det*c2;M.ey.y=det*a2;M.ey.z=0;M.ez.x=0;M.ez.y=0;M.ez.z=0};Mat332.prototype.getSymInverse33=function(M){var det=Vec3.dot(this.ex,Vec3.cross(this.ey,this.ez));if(det!==0){det=1/det}var a11=this.ex.x;var a12=this.ey.x;var a13=this.ez.x;var a22=this.ey.y;var a23=this.ez.y;var a33=this.ez.z;M.ex.x=det*(a22*a33-a23*a23);M.ex.y=det*(a13*a23-a12*a33);M.ex.z=det*(a12*a23-a13*a22);M.ey.x=M.ex.y;M.ey.y=det*(a11*a33-a13*a13);M.ey.z=det*(a13*a12-a11*a23);M.ez.x=M.ex.z;M.ez.y=M.ey.z;M.ez.z=det*(a11*a22-a12*a12)};Mat332.mul=function(a2,b2){if(b2&&"z"in b2&&"y"in b2&&"x"in b2){var x2=a2.ex.x*b2.x+a2.ey.x*b2.y+a2.ez.x*b2.z;var y=a2.ex.y*b2.x+a2.ey.y*b2.y+a2.ez.y*b2.z;var z=a2.ex.z*b2.x+a2.ey.z*b2.y+a2.ez.z*b2.z;return new Vec3(x2,y,z)}else if(b2&&"y"in b2&&"x"in b2){var x2=a2.ex.x*b2.x+a2.ey.x*b2.y;var y=a2.ex.y*b2.x+a2.ey.y*b2.y;return Vec2.neo(x2,y)}};Mat332.mulVec3=function(a2,b2){var x2=a2.ex.x*b2.x+a2.ey.x*b2.y+a2.ez.x*b2.z;var y=a2.ex.y*b2.x+a2.ey.y*b2.y+a2.ez.y*b2.z;var z=a2.ex.z*b2.x+a2.ey.z*b2.y+a2.ez.z*b2.z;return new Vec3(x2,y,z)};Mat332.mulVec2=function(a2,b2){var x2=a2.ex.x*b2.x+a2.ey.x*b2.y;var y=a2.ex.y*b2.x+a2.ey.y*b2.y;return Vec2.neo(x2,y)};Mat332.add=function(a2,b2){return new Mat332(Vec3.add(a2.ex,b2.ex),Vec3.add(a2.ey,b2.ey),Vec3.add(a2.ez,b2.ez))};return Mat332}();var math_abs$4=Math.abs;var LimitState$2;(function(LimitState2){LimitState2[LimitState2["inactiveLimit"]=0]="inactiveLimit";LimitState2[LimitState2["atLowerLimit"]=1]="atLowerLimit";LimitState2[LimitState2["atUpperLimit"]=2]="atUpperLimit";LimitState2[LimitState2["equalLimits"]=3]="equalLimits"})(LimitState$2||(LimitState$2={}));var DEFAULTS$8={lowerAngle:0,upperAngle:0,maxMotorTorque:0,motorSpeed:0,enableLimit:false,enableMotor:false};var RevoluteJoint=function(_super){__extends(RevoluteJoint2,_super);function RevoluteJoint2(def,bodyA,bodyB,anchor){var _this=this;var _a2,_b,_c,_d,_e,_f;if(!(_this instanceof RevoluteJoint2)){return new RevoluteJoint2(def,bodyA,bodyB,anchor)}def=def!==null&&def!==void 0?def:{};_this=_super.call(this,def,bodyA,bodyB)||this;bodyA=_this.m_bodyA;bodyB=_this.m_bodyB;_this.m_mass=new Mat33;_this.m_limitState=LimitState$2.inactiveLimit;_this.m_type=RevoluteJoint2.TYPE;if(Vec2.isValid(anchor)){_this.m_localAnchorA=bodyA.getLocalPoint(anchor)}else if(Vec2.isValid(def.localAnchorA)){_this.m_localAnchorA=Vec2.clone(def.localAnchorA)}else{_this.m_localAnchorA=Vec2.zero()}if(Vec2.isValid(anchor)){_this.m_localAnchorB=bodyB.getLocalPoint(anchor)}else if(Vec2.isValid(def.localAnchorB)){_this.m_localAnchorB=Vec2.clone(def.localAnchorB)}else{_this.m_localAnchorB=Vec2.zero()}if(Number.isFinite(def.referenceAngle)){_this.m_referenceAngle=def.referenceAngle}else{_this.m_referenceAngle=bodyB.getAngle()-bodyA.getAngle()}_this.m_impulse=new Vec3;_this.m_motorImpulse=0;_this.m_lowerAngle=(_a2=def.lowerAngle)!==null&&_a2!==void 0?_a2:DEFAULTS$8.lowerAngle;_this.m_upperAngle=(_b=def.upperAngle)!==null&&_b!==void 0?_b:DEFAULTS$8.upperAngle;_this.m_maxMotorTorque=(_c=def.maxMotorTorque)!==null&&_c!==void 0?_c:DEFAULTS$8.maxMotorTorque;_this.m_motorSpeed=(_d=def.motorSpeed)!==null&&_d!==void 0?_d:DEFAULTS$8.motorSpeed;_this.m_enableLimit=(_e=def.enableLimit)!==null&&_e!==void 0?_e:DEFAULTS$8.enableLimit;_this.m_enableMotor=(_f=def.enableMotor)!==null&&_f!==void 0?_f:DEFAULTS$8.enableMotor;return _this}RevoluteJoint2.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,lowerAngle:this.m_lowerAngle,upperAngle:this.m_upperAngle,maxMotorTorque:this.m_maxMotorTorque,motorSpeed:this.m_motorSpeed,enableLimit:this.m_enableLimit,enableMotor:this.m_enableMotor,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,referenceAngle:this.m_referenceAngle}};RevoluteJoint2._deserialize=function(data,world,restore){data=__assign({},data);data.bodyA=restore(Body,data.bodyA,world);data.bodyB=restore(Body,data.bodyB,world);var joint=new RevoluteJoint2(data);return joint};RevoluteJoint2.prototype._reset=function(def){if(def.anchorA){this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(def.anchorA))}else if(def.localAnchorA){this.m_localAnchorA.setVec2(def.localAnchorA)}if(def.anchorB){this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(def.anchorB))}else if(def.localAnchorB){this.m_localAnchorB.setVec2(def.localAnchorB)}if(Number.isFinite(def.referenceAngle)){this.m_referenceAngle=def.referenceAngle}if(def.enableLimit!==void 0){this.m_enableLimit=def.enableLimit}if(Number.isFinite(def.lowerAngle)){this.m_lowerAngle=def.lowerAngle}if(Number.isFinite(def.upperAngle)){this.m_upperAngle=def.upperAngle}if(Number.isFinite(def.maxMotorTorque)){this.m_maxMotorTorque=def.maxMotorTorque}if(Number.isFinite(def.motorSpeed)){this.m_motorSpeed=def.motorSpeed}if(def.enableMotor!==void 0){this.m_enableMotor=def.enableMotor}};RevoluteJoint2.prototype.getLocalAnchorA=function(){return this.m_localAnchorA};RevoluteJoint2.prototype.getLocalAnchorB=function(){return this.m_localAnchorB};RevoluteJoint2.prototype.getReferenceAngle=function(){return this.m_referenceAngle};RevoluteJoint2.prototype.getJointAngle=function(){var bA=this.m_bodyA;var bB=this.m_bodyB;return bB.m_sweep.a-bA.m_sweep.a-this.m_referenceAngle};RevoluteJoint2.prototype.getJointSpeed=function(){var bA=this.m_bodyA;var bB=this.m_bodyB;return bB.m_angularVelocity-bA.m_angularVelocity};RevoluteJoint2.prototype.isMotorEnabled=function(){return this.m_enableMotor};RevoluteJoint2.prototype.enableMotor=function(flag){if(flag==this.m_enableMotor)return;this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_enableMotor=flag};RevoluteJoint2.prototype.getMotorTorque=function(inv_dt){return inv_dt*this.m_motorImpulse};RevoluteJoint2.prototype.setMotorSpeed=function(speed){if(speed==this.m_motorSpeed)return;this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_motorSpeed=speed};RevoluteJoint2.prototype.getMotorSpeed=function(){return this.m_motorSpeed};RevoluteJoint2.prototype.setMaxMotorTorque=function(torque){if(torque==this.m_maxMotorTorque)return;this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_maxMotorTorque=torque};RevoluteJoint2.prototype.getMaxMotorTorque=function(){return this.m_maxMotorTorque};RevoluteJoint2.prototype.isLimitEnabled=function(){return this.m_enableLimit};RevoluteJoint2.prototype.enableLimit=function(flag){if(flag!=this.m_enableLimit){this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_enableLimit=flag;this.m_impulse.z=0}};RevoluteJoint2.prototype.getLowerLimit=function(){return this.m_lowerAngle};RevoluteJoint2.prototype.getUpperLimit=function(){return this.m_upperAngle};RevoluteJoint2.prototype.setLimits=function(lower,upper){if(lower!=this.m_lowerAngle||upper!=this.m_upperAngle){this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_impulse.z=0;this.m_lowerAngle=lower;this.m_upperAngle=upper}};RevoluteJoint2.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)};RevoluteJoint2.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)};RevoluteJoint2.prototype.getReactionForce=function(inv_dt){return Vec2.neo(this.m_impulse.x,this.m_impulse.y).mul(inv_dt)};RevoluteJoint2.prototype.getReactionTorque=function(inv_dt){return inv_dt*this.m_impulse.z};RevoluteJoint2.prototype.initVelocityConstraints=function(step){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter;this.m_localCenterB=this.m_bodyB.m_sweep.localCenter;this.m_invMassA=this.m_bodyA.m_invMass;this.m_invMassB=this.m_bodyB.m_invMass;this.m_invIA=this.m_bodyA.m_invI;this.m_invIB=this.m_bodyB.m_invI;var aA=this.m_bodyA.c_position.a;var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var aB=this.m_bodyB.c_position.a;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var qA=Rot.neo(aA);var qB=Rot.neo(aB);this.m_rA=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));this.m_rB=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var fixedRotation=iA+iB===0;this.m_mass.ex.x=mA+mB+this.m_rA.y*this.m_rA.y*iA+this.m_rB.y*this.m_rB.y*iB;this.m_mass.ey.x=-this.m_rA.y*this.m_rA.x*iA-this.m_rB.y*this.m_rB.x*iB;this.m_mass.ez.x=-this.m_rA.y*iA-this.m_rB.y*iB;this.m_mass.ex.y=this.m_mass.ey.x;this.m_mass.ey.y=mA+mB+this.m_rA.x*this.m_rA.x*iA+this.m_rB.x*this.m_rB.x*iB;this.m_mass.ez.y=this.m_rA.x*iA+this.m_rB.x*iB;this.m_mass.ex.z=this.m_mass.ez.x;this.m_mass.ey.z=this.m_mass.ez.y;this.m_mass.ez.z=iA+iB;this.m_motorMass=iA+iB;if(this.m_motorMass>0){this.m_motorMass=1/this.m_motorMass}if(this.m_enableMotor==false||fixedRotation){this.m_motorImpulse=0}if(this.m_enableLimit&&fixedRotation==false){var jointAngle=aB-aA-this.m_referenceAngle;if(math_abs$4(this.m_upperAngle-this.m_lowerAngle)<2*SettingsInternal.angularSlop){this.m_limitState=LimitState$2.equalLimits}else if(jointAngle<=this.m_lowerAngle){if(this.m_limitState!=LimitState$2.atLowerLimit){this.m_impulse.z=0}this.m_limitState=LimitState$2.atLowerLimit}else if(jointAngle>=this.m_upperAngle){if(this.m_limitState!=LimitState$2.atUpperLimit){this.m_impulse.z=0}this.m_limitState=LimitState$2.atUpperLimit}else{this.m_limitState=LimitState$2.inactiveLimit;this.m_impulse.z=0}}else{this.m_limitState=LimitState$2.inactiveLimit}if(step.warmStarting){this.m_impulse.mul(step.dtRatio);this.m_motorImpulse*=step.dtRatio;var P3=Vec2.neo(this.m_impulse.x,this.m_impulse.y);vA2.subMul(mA,P3);wA-=iA*(Vec2.crossVec2Vec2(this.m_rA,P3)+this.m_motorImpulse+this.m_impulse.z);vB2.addMul(mB,P3);wB+=iB*(Vec2.crossVec2Vec2(this.m_rB,P3)+this.m_motorImpulse+this.m_impulse.z)}else{this.m_impulse.setZero();this.m_motorImpulse=0}this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};RevoluteJoint2.prototype.solveVelocityConstraints=function(step){var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var fixedRotation=iA+iB===0;if(this.m_enableMotor&&this.m_limitState!=LimitState$2.equalLimits&&fixedRotation==false){var Cdot=wB-wA-this.m_motorSpeed;var impulse=-this.m_motorMass*Cdot;var oldImpulse=this.m_motorImpulse;var maxImpulse=step.dt*this.m_maxMotorTorque;this.m_motorImpulse=clamp(this.m_motorImpulse+impulse,-maxImpulse,maxImpulse);impulse=this.m_motorImpulse-oldImpulse;wA-=iA*impulse;wB+=iB*impulse}if(this.m_enableLimit&&this.m_limitState!=LimitState$2.inactiveLimit&&fixedRotation==false){var Cdot1=Vec2.zero();Cdot1.addCombine(1,vB2,1,Vec2.crossNumVec2(wB,this.m_rB));Cdot1.subCombine(1,vA2,1,Vec2.crossNumVec2(wA,this.m_rA));var Cdot2=wB-wA;var Cdot=new Vec3(Cdot1.x,Cdot1.y,Cdot2);var impulse=Vec3.neg(this.m_mass.solve33(Cdot));if(this.m_limitState==LimitState$2.equalLimits){this.m_impulse.add(impulse)}else if(this.m_limitState==LimitState$2.atLowerLimit){var newImpulse=this.m_impulse.z+impulse.z;if(newImpulse<0){var rhs=Vec2.combine(-1,Cdot1,this.m_impulse.z,Vec2.neo(this.m_mass.ez.x,this.m_mass.ez.y));var reduced=this.m_mass.solve22(rhs);impulse.x=reduced.x;impulse.y=reduced.y;impulse.z=-this.m_impulse.z;this.m_impulse.x+=reduced.x;this.m_impulse.y+=reduced.y;this.m_impulse.z=0}else{this.m_impulse.add(impulse)}}else if(this.m_limitState==LimitState$2.atUpperLimit){var newImpulse=this.m_impulse.z+impulse.z;if(newImpulse>0){var rhs=Vec2.combine(-1,Cdot1,this.m_impulse.z,Vec2.neo(this.m_mass.ez.x,this.m_mass.ez.y));var reduced=this.m_mass.solve22(rhs);impulse.x=reduced.x;impulse.y=reduced.y;impulse.z=-this.m_impulse.z;this.m_impulse.x+=reduced.x;this.m_impulse.y+=reduced.y;this.m_impulse.z=0}else{this.m_impulse.add(impulse)}}var P3=Vec2.neo(impulse.x,impulse.y);vA2.subMul(mA,P3);wA-=iA*(Vec2.crossVec2Vec2(this.m_rA,P3)+impulse.z);vB2.addMul(mB,P3);wB+=iB*(Vec2.crossVec2Vec2(this.m_rB,P3)+impulse.z)}else{var Cdot=Vec2.zero();Cdot.addCombine(1,vB2,1,Vec2.crossNumVec2(wB,this.m_rB));Cdot.subCombine(1,vA2,1,Vec2.crossNumVec2(wA,this.m_rA));var impulse=this.m_mass.solve22(Vec2.neg(Cdot));this.m_impulse.x+=impulse.x;this.m_impulse.y+=impulse.y;vA2.subMul(mA,impulse);wA-=iA*Vec2.crossVec2Vec2(this.m_rA,impulse);vB2.addMul(mB,impulse);wB+=iB*Vec2.crossVec2Vec2(this.m_rB,impulse)}this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};RevoluteJoint2.prototype.solvePositionConstraints=function(step){var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var qA=Rot.neo(aA);var qB=Rot.neo(aB);var angularError=0;var positionError=0;var fixedRotation=this.m_invIA+this.m_invIB==0;if(this.m_enableLimit&&this.m_limitState!=LimitState$2.inactiveLimit&&fixedRotation==false){var angle=aB-aA-this.m_referenceAngle;var limitImpulse=0;if(this.m_limitState==LimitState$2.equalLimits){var C=clamp(angle-this.m_lowerAngle,-SettingsInternal.maxAngularCorrection,SettingsInternal.maxAngularCorrection);limitImpulse=-this.m_motorMass*C;angularError=math_abs$4(C)}else if(this.m_limitState==LimitState$2.atLowerLimit){var C=angle-this.m_lowerAngle;angularError=-C;C=clamp(C+SettingsInternal.angularSlop,-SettingsInternal.maxAngularCorrection,0);limitImpulse=-this.m_motorMass*C}else if(this.m_limitState==LimitState$2.atUpperLimit){var C=angle-this.m_upperAngle;angularError=C;C=clamp(C-SettingsInternal.angularSlop,0,SettingsInternal.maxAngularCorrection);limitImpulse=-this.m_motorMass*C}aA-=this.m_invIA*limitImpulse;aB+=this.m_invIB*limitImpulse}{qA.setAngle(aA);qB.setAngle(aB);var rA2=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));var rB2=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));var C=Vec2.zero();C.addCombine(1,cB2,1,rB2);C.subCombine(1,cA2,1,rA2);positionError=C.length();var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var K=new Mat22;K.ex.x=mA+mB+iA*rA2.y*rA2.y+iB*rB2.y*rB2.y;K.ex.y=-iA*rA2.x*rA2.y-iB*rB2.x*rB2.y;K.ey.x=K.ex.y;K.ey.y=mA+mB+iA*rA2.x*rA2.x+iB*rB2.x*rB2.x;var impulse=Vec2.neg(K.solve(C));cA2.subMul(mA,impulse);aA-=iA*Vec2.crossVec2Vec2(rA2,impulse);cB2.addMul(mB,impulse);aB+=iB*Vec2.crossVec2Vec2(rB2,impulse)}this.m_bodyA.c_position.c.setVec2(cA2);this.m_bodyA.c_position.a=aA;this.m_bodyB.c_position.c.setVec2(cB2);this.m_bodyB.c_position.a=aB;return positionError<=SettingsInternal.linearSlop&&angularError<=SettingsInternal.angularSlop};RevoluteJoint2.TYPE="revolute-joint";return RevoluteJoint2}(Joint);var math_abs$3=Math.abs;var math_max=Math.max;var math_min$2=Math.min;var LimitState$1;(function(LimitState2){LimitState2[LimitState2["inactiveLimit"]=0]="inactiveLimit";LimitState2[LimitState2["atLowerLimit"]=1]="atLowerLimit";LimitState2[LimitState2["atUpperLimit"]=2]="atUpperLimit";LimitState2[LimitState2["equalLimits"]=3]="equalLimits"})(LimitState$1||(LimitState$1={}));var DEFAULTS$7={enableLimit:false,lowerTranslation:0,upperTranslation:0,enableMotor:false,maxMotorForce:0,motorSpeed:0};var PrismaticJoint=function(_super){__extends(PrismaticJoint2,_super);function PrismaticJoint2(def,bodyA,bodyB,anchor,axis){var _this=this;if(!(_this instanceof PrismaticJoint2)){return new PrismaticJoint2(def,bodyA,bodyB,anchor,axis)}def=options(def,DEFAULTS$7);_this=_super.call(this,def,bodyA,bodyB)||this;bodyA=_this.m_bodyA;bodyB=_this.m_bodyB;_this.m_type=PrismaticJoint2.TYPE;_this.m_localAnchorA=Vec2.clone(anchor?bodyA.getLocalPoint(anchor):def.localAnchorA||Vec2.zero());_this.m_localAnchorB=Vec2.clone(anchor?bodyB.getLocalPoint(anchor):def.localAnchorB||Vec2.zero());_this.m_localXAxisA=Vec2.clone(axis?bodyA.getLocalVector(axis):def.localAxisA||Vec2.neo(1,0));_this.m_localXAxisA.normalize();_this.m_localYAxisA=Vec2.crossNumVec2(1,_this.m_localXAxisA);_this.m_referenceAngle=Number.isFinite(def.referenceAngle)?def.referenceAngle:bodyB.getAngle()-bodyA.getAngle();_this.m_impulse=new Vec3;_this.m_motorMass=0;_this.m_motorImpulse=0;_this.m_lowerTranslation=def.lowerTranslation;_this.m_upperTranslation=def.upperTranslation;_this.m_maxMotorForce=def.maxMotorForce;_this.m_motorSpeed=def.motorSpeed;_this.m_enableLimit=def.enableLimit;_this.m_enableMotor=def.enableMotor;_this.m_limitState=LimitState$1.inactiveLimit;_this.m_axis=Vec2.zero();_this.m_perp=Vec2.zero();_this.m_K=new Mat33;return _this}PrismaticJoint2.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,lowerTranslation:this.m_lowerTranslation,upperTranslation:this.m_upperTranslation,maxMotorForce:this.m_maxMotorForce,motorSpeed:this.m_motorSpeed,enableLimit:this.m_enableLimit,enableMotor:this.m_enableMotor,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,localAxisA:this.m_localXAxisA,referenceAngle:this.m_referenceAngle}};PrismaticJoint2._deserialize=function(data,world,restore){data=__assign({},data);data.bodyA=restore(Body,data.bodyA,world);data.bodyB=restore(Body,data.bodyB,world);data.localAxisA=Vec2.clone(data.localAxisA);var joint=new PrismaticJoint2(data);return joint};PrismaticJoint2.prototype._reset=function(def){if(def.anchorA){this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(def.anchorA))}else if(def.localAnchorA){this.m_localAnchorA.setVec2(def.localAnchorA)}if(def.anchorB){this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(def.anchorB))}else if(def.localAnchorB){this.m_localAnchorB.setVec2(def.localAnchorB)}if(def.localAxisA){this.m_localXAxisA.setVec2(def.localAxisA);this.m_localYAxisA.setVec2(Vec2.crossNumVec2(1,def.localAxisA))}if(Number.isFinite(def.referenceAngle)){this.m_referenceAngle=def.referenceAngle}if(typeof def.enableLimit!=="undefined"){this.m_enableLimit=!!def.enableLimit}if(Number.isFinite(def.lowerTranslation)){this.m_lowerTranslation=def.lowerTranslation}if(Number.isFinite(def.upperTranslation)){this.m_upperTranslation=def.upperTranslation}if(typeof def.enableMotor!=="undefined"){this.m_enableMotor=!!def.enableMotor}if(Number.isFinite(def.maxMotorForce)){this.m_maxMotorForce=def.maxMotorForce}if(Number.isFinite(def.motorSpeed)){this.m_motorSpeed=def.motorSpeed}};PrismaticJoint2.prototype.getLocalAnchorA=function(){return this.m_localAnchorA};PrismaticJoint2.prototype.getLocalAnchorB=function(){return this.m_localAnchorB};PrismaticJoint2.prototype.getLocalAxisA=function(){return this.m_localXAxisA};PrismaticJoint2.prototype.getReferenceAngle=function(){return this.m_referenceAngle};PrismaticJoint2.prototype.getJointTranslation=function(){var pA2=this.m_bodyA.getWorldPoint(this.m_localAnchorA);var pB2=this.m_bodyB.getWorldPoint(this.m_localAnchorB);var d2=Vec2.sub(pB2,pA2);var axis=this.m_bodyA.getWorldVector(this.m_localXAxisA);var translation2=Vec2.dot(d2,axis);return translation2};PrismaticJoint2.prototype.getJointSpeed=function(){var bA=this.m_bodyA;var bB=this.m_bodyB;var rA2=Rot.mulVec2(bA.m_xf.q,Vec2.sub(this.m_localAnchorA,bA.m_sweep.localCenter));var rB2=Rot.mulVec2(bB.m_xf.q,Vec2.sub(this.m_localAnchorB,bB.m_sweep.localCenter));var p1=Vec2.add(bA.m_sweep.c,rA2);var p2=Vec2.add(bB.m_sweep.c,rB2);var d2=Vec2.sub(p2,p1);var axis=Rot.mulVec2(bA.m_xf.q,this.m_localXAxisA);var vA2=bA.m_linearVelocity;var vB2=bB.m_linearVelocity;var wA=bA.m_angularVelocity;var wB=bB.m_angularVelocity;var speed=Vec2.dot(d2,Vec2.crossNumVec2(wA,axis))+Vec2.dot(axis,Vec2.sub(Vec2.addCrossNumVec2(vB2,wB,rB2),Vec2.addCrossNumVec2(vA2,wA,rA2)));return speed};PrismaticJoint2.prototype.isLimitEnabled=function(){return this.m_enableLimit};PrismaticJoint2.prototype.enableLimit=function(flag){if(flag!=this.m_enableLimit){this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_enableLimit=flag;this.m_impulse.z=0}};PrismaticJoint2.prototype.getLowerLimit=function(){return this.m_lowerTranslation};PrismaticJoint2.prototype.getUpperLimit=function(){return this.m_upperTranslation};PrismaticJoint2.prototype.setLimits=function(lower,upper){if(lower!=this.m_lowerTranslation||upper!=this.m_upperTranslation){this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_lowerTranslation=lower;this.m_upperTranslation=upper;this.m_impulse.z=0}};PrismaticJoint2.prototype.isMotorEnabled=function(){return this.m_enableMotor};PrismaticJoint2.prototype.enableMotor=function(flag){if(flag==this.m_enableMotor)return;this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_enableMotor=flag};PrismaticJoint2.prototype.setMotorSpeed=function(speed){if(speed==this.m_motorSpeed)return;this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_motorSpeed=speed};PrismaticJoint2.prototype.setMaxMotorForce=function(force){if(force==this.m_maxMotorForce)return;this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_maxMotorForce=force};PrismaticJoint2.prototype.getMaxMotorForce=function(){return this.m_maxMotorForce};PrismaticJoint2.prototype.getMotorSpeed=function(){return this.m_motorSpeed};PrismaticJoint2.prototype.getMotorForce=function(inv_dt){return inv_dt*this.m_motorImpulse};PrismaticJoint2.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)};PrismaticJoint2.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)};PrismaticJoint2.prototype.getReactionForce=function(inv_dt){return Vec2.combine(this.m_impulse.x,this.m_perp,this.m_motorImpulse+this.m_impulse.z,this.m_axis).mul(inv_dt)};PrismaticJoint2.prototype.getReactionTorque=function(inv_dt){return inv_dt*this.m_impulse.y};PrismaticJoint2.prototype.initVelocityConstraints=function(step){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter;this.m_localCenterB=this.m_bodyB.m_sweep.localCenter;this.m_invMassA=this.m_bodyA.m_invMass;this.m_invMassB=this.m_bodyB.m_invMass;this.m_invIA=this.m_bodyA.m_invI;this.m_invIB=this.m_bodyB.m_invI;var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var qA=Rot.neo(aA);var qB=Rot.neo(aB);var rA2=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));var rB2=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));var d2=Vec2.zero();d2.addCombine(1,cB2,1,rB2);d2.subCombine(1,cA2,1,rA2);var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;{this.m_axis=Rot.mulVec2(qA,this.m_localXAxisA);this.m_a1=Vec2.crossVec2Vec2(Vec2.add(d2,rA2),this.m_axis);this.m_a2=Vec2.crossVec2Vec2(rB2,this.m_axis);this.m_motorMass=mA+mB+iA*this.m_a1*this.m_a1+iB*this.m_a2*this.m_a2;if(this.m_motorMass>0){this.m_motorMass=1/this.m_motorMass}}{this.m_perp=Rot.mulVec2(qA,this.m_localYAxisA);this.m_s1=Vec2.crossVec2Vec2(Vec2.add(d2,rA2),this.m_perp);this.m_s2=Vec2.crossVec2Vec2(rB2,this.m_perp);Vec2.crossVec2Vec2(rA2,this.m_perp);var k11=mA+mB+iA*this.m_s1*this.m_s1+iB*this.m_s2*this.m_s2;var k12=iA*this.m_s1+iB*this.m_s2;var k13=iA*this.m_s1*this.m_a1+iB*this.m_s2*this.m_a2;var k22=iA+iB;if(k22==0){k22=1}var k23=iA*this.m_a1+iB*this.m_a2;var k33=mA+mB+iA*this.m_a1*this.m_a1+iB*this.m_a2*this.m_a2;this.m_K.ex.set(k11,k12,k13);this.m_K.ey.set(k12,k22,k23);this.m_K.ez.set(k13,k23,k33)}if(this.m_enableLimit){var jointTranslation=Vec2.dot(this.m_axis,d2);if(math_abs$3(this.m_upperTranslation-this.m_lowerTranslation)<2*SettingsInternal.linearSlop){this.m_limitState=LimitState$1.equalLimits}else if(jointTranslation<=this.m_lowerTranslation){if(this.m_limitState!=LimitState$1.atLowerLimit){this.m_limitState=LimitState$1.atLowerLimit;this.m_impulse.z=0}}else if(jointTranslation>=this.m_upperTranslation){if(this.m_limitState!=LimitState$1.atUpperLimit){this.m_limitState=LimitState$1.atUpperLimit;this.m_impulse.z=0}}else{this.m_limitState=LimitState$1.inactiveLimit;this.m_impulse.z=0}}else{this.m_limitState=LimitState$1.inactiveLimit;this.m_impulse.z=0}if(this.m_enableMotor==false){this.m_motorImpulse=0}if(step.warmStarting){this.m_impulse.mul(step.dtRatio);this.m_motorImpulse*=step.dtRatio;var P3=Vec2.combine(this.m_impulse.x,this.m_perp,this.m_motorImpulse+this.m_impulse.z,this.m_axis);var LA=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1;var LB=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a2;vA2.subMul(mA,P3);wA-=iA*LA;vB2.addMul(mB,P3);wB+=iB*LB}else{this.m_impulse.setZero();this.m_motorImpulse=0}this.m_bodyA.c_velocity.v.setVec2(vA2);this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v.setVec2(vB2);this.m_bodyB.c_velocity.w=wB};PrismaticJoint2.prototype.solveVelocityConstraints=function(step){var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;if(this.m_enableMotor&&this.m_limitState!=LimitState$1.equalLimits){var Cdot=Vec2.dot(this.m_axis,Vec2.sub(vB2,vA2))+this.m_a2*wB-this.m_a1*wA;var impulse=this.m_motorMass*(this.m_motorSpeed-Cdot);var oldImpulse=this.m_motorImpulse;var maxImpulse=step.dt*this.m_maxMotorForce;this.m_motorImpulse=clamp(this.m_motorImpulse+impulse,-maxImpulse,maxImpulse);impulse=this.m_motorImpulse-oldImpulse;var P3=Vec2.mulNumVec2(impulse,this.m_axis);var LA=impulse*this.m_a1;var LB=impulse*this.m_a2;vA2.subMul(mA,P3);wA-=iA*LA;vB2.addMul(mB,P3);wB+=iB*LB}var Cdot1=Vec2.zero();Cdot1.x+=Vec2.dot(this.m_perp,vB2)+this.m_s2*wB;Cdot1.x-=Vec2.dot(this.m_perp,vA2)+this.m_s1*wA;Cdot1.y=wB-wA;if(this.m_enableLimit&&this.m_limitState!=LimitState$1.inactiveLimit){var Cdot2=0;Cdot2+=Vec2.dot(this.m_axis,vB2)+this.m_a2*wB;Cdot2-=Vec2.dot(this.m_axis,vA2)+this.m_a1*wA;var Cdot=new Vec3(Cdot1.x,Cdot1.y,Cdot2);var f1=Vec3.clone(this.m_impulse);var df=this.m_K.solve33(Vec3.neg(Cdot));this.m_impulse.add(df);if(this.m_limitState==LimitState$1.atLowerLimit){this.m_impulse.z=math_max(this.m_impulse.z,0)}else if(this.m_limitState==LimitState$1.atUpperLimit){this.m_impulse.z=math_min$2(this.m_impulse.z,0)}var b2=Vec2.combine(-1,Cdot1,-(this.m_impulse.z-f1.z),Vec2.neo(this.m_K.ez.x,this.m_K.ez.y));var f2r=Vec2.add(this.m_K.solve22(b2),Vec2.neo(f1.x,f1.y));this.m_impulse.x=f2r.x;this.m_impulse.y=f2r.y;df=Vec3.sub(this.m_impulse,f1);var P3=Vec2.combine(df.x,this.m_perp,df.z,this.m_axis);var LA=df.x*this.m_s1+df.y+df.z*this.m_a1;var LB=df.x*this.m_s2+df.y+df.z*this.m_a2;vA2.subMul(mA,P3);wA-=iA*LA;vB2.addMul(mB,P3);wB+=iB*LB}else{var df=this.m_K.solve22(Vec2.neg(Cdot1));this.m_impulse.x+=df.x;this.m_impulse.y+=df.y;var P3=Vec2.mulNumVec2(df.x,this.m_perp);var LA=df.x*this.m_s1+df.y;var LB=df.x*this.m_s2+df.y;vA2.subMul(mA,P3);wA-=iA*LA;vB2.addMul(mB,P3);wB+=iB*LB}this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};PrismaticJoint2.prototype.solvePositionConstraints=function(step){var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var qA=Rot.neo(aA);var qB=Rot.neo(aB);var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var rA2=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));var rB2=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));var d2=Vec2.sub(Vec2.add(cB2,rB2),Vec2.add(cA2,rA2));var axis=Rot.mulVec2(qA,this.m_localXAxisA);var a1=Vec2.crossVec2Vec2(Vec2.add(d2,rA2),axis);var a2=Vec2.crossVec2Vec2(rB2,axis);var perp2=Rot.mulVec2(qA,this.m_localYAxisA);var s1=Vec2.crossVec2Vec2(Vec2.add(d2,rA2),perp2);var s2=Vec2.crossVec2Vec2(rB2,perp2);var impulse=new Vec3;var C1=Vec2.zero();C1.x=Vec2.dot(perp2,d2);C1.y=aB-aA-this.m_referenceAngle;var linearError=math_abs$3(C1.x);var angularError=math_abs$3(C1.y);var linearSlop=SettingsInternal.linearSlop;var maxLinearCorrection=SettingsInternal.maxLinearCorrection;var active=false;var C2=0;if(this.m_enableLimit){var translation2=Vec2.dot(axis,d2);if(math_abs$3(this.m_upperTranslation-this.m_lowerTranslation)<2*linearSlop){C2=clamp(translation2,-maxLinearCorrection,maxLinearCorrection);linearError=math_max(linearError,math_abs$3(translation2));active=true}else if(translation2<=this.m_lowerTranslation){C2=clamp(translation2-this.m_lowerTranslation+linearSlop,-maxLinearCorrection,0);linearError=Math.max(linearError,this.m_lowerTranslation-translation2);active=true}else if(translation2>=this.m_upperTranslation){C2=clamp(translation2-this.m_upperTranslation-linearSlop,0,maxLinearCorrection);linearError=Math.max(linearError,translation2-this.m_upperTranslation);active=true}}if(active){var k11=mA+mB+iA*s1*s1+iB*s2*s2;var k12=iA*s1+iB*s2;var k13=iA*s1*a1+iB*s2*a2;var k22=iA+iB;if(k22==0){k22=1}var k23=iA*a1+iB*a2;var k33=mA+mB+iA*a1*a1+iB*a2*a2;var K=new Mat33;K.ex.set(k11,k12,k13);K.ey.set(k12,k22,k23);K.ez.set(k13,k23,k33);var C=new Vec3;C.x=C1.x;C.y=C1.y;C.z=C2;impulse=K.solve33(Vec3.neg(C))}else{var k11=mA+mB+iA*s1*s1+iB*s2*s2;var k12=iA*s1+iB*s2;var k22=iA+iB;if(k22==0){k22=1}var K=new Mat22;K.ex.setNum(k11,k12);K.ey.setNum(k12,k22);var impulse1=K.solve(Vec2.neg(C1));impulse.x=impulse1.x;impulse.y=impulse1.y;impulse.z=0}var P3=Vec2.combine(impulse.x,perp2,impulse.z,axis);var LA=impulse.x*s1+impulse.y+impulse.z*a1;var LB=impulse.x*s2+impulse.y+impulse.z*a2;cA2.subMul(mA,P3);aA-=iA*LA;cB2.addMul(mB,P3);aB+=iB*LB;this.m_bodyA.c_position.c=cA2;this.m_bodyA.c_position.a=aA;this.m_bodyB.c_position.c=cB2;this.m_bodyB.c_position.a=aB;return linearError<=SettingsInternal.linearSlop&&angularError<=SettingsInternal.angularSlop};PrismaticJoint2.TYPE="prismatic-joint";return PrismaticJoint2}(Joint);var DEFAULTS$6={ratio:1};var GearJoint=function(_super){__extends(GearJoint2,_super);function GearJoint2(def,bodyA,bodyB,joint1,joint2,ratio){var _this=this;if(!(_this instanceof GearJoint2)){return new GearJoint2(def,bodyA,bodyB,joint1,joint2,ratio)}def=options(def,DEFAULTS$6);_this=_super.call(this,def,bodyA,bodyB)||this;bodyA=_this.m_bodyA;bodyB=_this.m_bodyB;_this.m_type=GearJoint2.TYPE;_this.m_joint1=joint1?joint1:def.joint1;_this.m_joint2=joint2?joint2:def.joint2;_this.m_ratio=Number.isFinite(ratio)?ratio:def.ratio;_this.m_type1=_this.m_joint1.getType();_this.m_type2=_this.m_joint2.getType();var coordinateA;var coordinateB;_this.m_bodyC=_this.m_joint1.getBodyA();_this.m_bodyA=_this.m_joint1.getBodyB();var xfA2=_this.m_bodyA.m_xf;var aA=_this.m_bodyA.m_sweep.a;var xfC=_this.m_bodyC.m_xf;var aC=_this.m_bodyC.m_sweep.a;if(_this.m_type1===RevoluteJoint.TYPE){var revolute=_this.m_joint1;_this.m_localAnchorC=revolute.m_localAnchorA;_this.m_localAnchorA=revolute.m_localAnchorB;_this.m_referenceAngleA=revolute.m_referenceAngle;_this.m_localAxisC=Vec2.zero();coordinateA=aA-aC-_this.m_referenceAngleA}else{var prismatic=_this.m_joint1;_this.m_localAnchorC=prismatic.m_localAnchorA;_this.m_localAnchorA=prismatic.m_localAnchorB;_this.m_referenceAngleA=prismatic.m_referenceAngle;_this.m_localAxisC=prismatic.m_localXAxisA;var pC=_this.m_localAnchorC;var pA2=Rot.mulTVec2(xfC.q,Vec2.add(Rot.mulVec2(xfA2.q,_this.m_localAnchorA),Vec2.sub(xfA2.p,xfC.p)));coordinateA=Vec2.dot(pA2,_this.m_localAxisC)-Vec2.dot(pC,_this.m_localAxisC)}_this.m_bodyD=_this.m_joint2.getBodyA();_this.m_bodyB=_this.m_joint2.getBodyB();var xfB2=_this.m_bodyB.m_xf;var aB=_this.m_bodyB.m_sweep.a;var xfD=_this.m_bodyD.m_xf;var aD=_this.m_bodyD.m_sweep.a;if(_this.m_type2===RevoluteJoint.TYPE){var revolute=_this.m_joint2;_this.m_localAnchorD=revolute.m_localAnchorA;_this.m_localAnchorB=revolute.m_localAnchorB;_this.m_referenceAngleB=revolute.m_referenceAngle;_this.m_localAxisD=Vec2.zero();coordinateB=aB-aD-_this.m_referenceAngleB}else{var prismatic=_this.m_joint2;_this.m_localAnchorD=prismatic.m_localAnchorA;_this.m_localAnchorB=prismatic.m_localAnchorB;_this.m_referenceAngleB=prismatic.m_referenceAngle;_this.m_localAxisD=prismatic.m_localXAxisA;var pD=_this.m_localAnchorD;var pB2=Rot.mulTVec2(xfD.q,Vec2.add(Rot.mulVec2(xfB2.q,_this.m_localAnchorB),Vec2.sub(xfB2.p,xfD.p)));coordinateB=Vec2.dot(pB2,_this.m_localAxisD)-Vec2.dot(pD,_this.m_localAxisD)}_this.m_constant=coordinateA+_this.m_ratio*coordinateB;_this.m_impulse=0;return _this}GearJoint2.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,joint1:this.m_joint1,joint2:this.m_joint2,ratio:this.m_ratio}};GearJoint2._deserialize=function(data,world,restore){data=__assign({},data);data.bodyA=restore(Body,data.bodyA,world);data.bodyB=restore(Body,data.bodyB,world);data.joint1=restore(Joint,data.joint1,world);data.joint2=restore(Joint,data.joint2,world);var joint=new GearJoint2(data);return joint};GearJoint2.prototype._reset=function(def){if(Number.isFinite(def.ratio)){this.m_ratio=def.ratio}};GearJoint2.prototype.getJoint1=function(){return this.m_joint1};GearJoint2.prototype.getJoint2=function(){return this.m_joint2};GearJoint2.prototype.setRatio=function(ratio){this.m_ratio=ratio};GearJoint2.prototype.getRatio=function(){return this.m_ratio};GearJoint2.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)};GearJoint2.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)};GearJoint2.prototype.getReactionForce=function(inv_dt){return Vec2.mulNumVec2(this.m_impulse,this.m_JvAC).mul(inv_dt)};GearJoint2.prototype.getReactionTorque=function(inv_dt){var L=this.m_impulse*this.m_JwA;return inv_dt*L};GearJoint2.prototype.initVelocityConstraints=function(step){this.m_lcA=this.m_bodyA.m_sweep.localCenter;this.m_lcB=this.m_bodyB.m_sweep.localCenter;this.m_lcC=this.m_bodyC.m_sweep.localCenter;this.m_lcD=this.m_bodyD.m_sweep.localCenter;this.m_mA=this.m_bodyA.m_invMass;this.m_mB=this.m_bodyB.m_invMass;this.m_mC=this.m_bodyC.m_invMass;this.m_mD=this.m_bodyD.m_invMass;this.m_iA=this.m_bodyA.m_invI;this.m_iB=this.m_bodyB.m_invI;this.m_iC=this.m_bodyC.m_invI;this.m_iD=this.m_bodyD.m_invI;var aA=this.m_bodyA.c_position.a;var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var aB=this.m_bodyB.c_position.a;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var aC=this.m_bodyC.c_position.a;var vC=this.m_bodyC.c_velocity.v;var wC=this.m_bodyC.c_velocity.w;var aD=this.m_bodyD.c_position.a;var vD=this.m_bodyD.c_velocity.v;var wD=this.m_bodyD.c_velocity.w;var qA=Rot.neo(aA);var qB=Rot.neo(aB);var qC=Rot.neo(aC);var qD=Rot.neo(aD);this.m_mass=0;if(this.m_type1==RevoluteJoint.TYPE){this.m_JvAC=Vec2.zero();this.m_JwA=1;this.m_JwC=1;this.m_mass+=this.m_iA+this.m_iC}else{var u=Rot.mulVec2(qC,this.m_localAxisC);var rC=Rot.mulSub(qC,this.m_localAnchorC,this.m_lcC);var rA2=Rot.mulSub(qA,this.m_localAnchorA,this.m_lcA);this.m_JvAC=u;this.m_JwC=Vec2.crossVec2Vec2(rC,u);this.m_JwA=Vec2.crossVec2Vec2(rA2,u);this.m_mass+=this.m_mC+this.m_mA+this.m_iC*this.m_JwC*this.m_JwC+this.m_iA*this.m_JwA*this.m_JwA}if(this.m_type2==RevoluteJoint.TYPE){this.m_JvBD=Vec2.zero();this.m_JwB=this.m_ratio;this.m_JwD=this.m_ratio;this.m_mass+=this.m_ratio*this.m_ratio*(this.m_iB+this.m_iD)}else{var u=Rot.mulVec2(qD,this.m_localAxisD);var rD=Rot.mulSub(qD,this.m_localAnchorD,this.m_lcD);var rB2=Rot.mulSub(qB,this.m_localAnchorB,this.m_lcB);this.m_JvBD=Vec2.mulNumVec2(this.m_ratio,u);this.m_JwD=this.m_ratio*Vec2.crossVec2Vec2(rD,u);this.m_JwB=this.m_ratio*Vec2.crossVec2Vec2(rB2,u);this.m_mass+=this.m_ratio*this.m_ratio*(this.m_mD+this.m_mB)+this.m_iD*this.m_JwD*this.m_JwD+this.m_iB*this.m_JwB*this.m_JwB}this.m_mass=this.m_mass>0?1/this.m_mass:0;if(step.warmStarting){vA2.addMul(this.m_mA*this.m_impulse,this.m_JvAC);wA+=this.m_iA*this.m_impulse*this.m_JwA;vB2.addMul(this.m_mB*this.m_impulse,this.m_JvBD);wB+=this.m_iB*this.m_impulse*this.m_JwB;vC.subMul(this.m_mC*this.m_impulse,this.m_JvAC);wC-=this.m_iC*this.m_impulse*this.m_JwC;vD.subMul(this.m_mD*this.m_impulse,this.m_JvBD);wD-=this.m_iD*this.m_impulse*this.m_JwD}else{this.m_impulse=0}this.m_bodyA.c_velocity.v.setVec2(vA2);this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v.setVec2(vB2);this.m_bodyB.c_velocity.w=wB;this.m_bodyC.c_velocity.v.setVec2(vC);this.m_bodyC.c_velocity.w=wC;this.m_bodyD.c_velocity.v.setVec2(vD);this.m_bodyD.c_velocity.w=wD};GearJoint2.prototype.solveVelocityConstraints=function(step){var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var vC=this.m_bodyC.c_velocity.v;var wC=this.m_bodyC.c_velocity.w;var vD=this.m_bodyD.c_velocity.v;var wD=this.m_bodyD.c_velocity.w;var Cdot=Vec2.dot(this.m_JvAC,vA2)-Vec2.dot(this.m_JvAC,vC)+Vec2.dot(this.m_JvBD,vB2)-Vec2.dot(this.m_JvBD,vD);Cdot+=this.m_JwA*wA-this.m_JwC*wC+(this.m_JwB*wB-this.m_JwD*wD);var impulse=-this.m_mass*Cdot;this.m_impulse+=impulse;vA2.addMul(this.m_mA*impulse,this.m_JvAC);wA+=this.m_iA*impulse*this.m_JwA;vB2.addMul(this.m_mB*impulse,this.m_JvBD);wB+=this.m_iB*impulse*this.m_JwB;vC.subMul(this.m_mC*impulse,this.m_JvAC);wC-=this.m_iC*impulse*this.m_JwC;vD.subMul(this.m_mD*impulse,this.m_JvBD);wD-=this.m_iD*impulse*this.m_JwD;this.m_bodyA.c_velocity.v.setVec2(vA2);this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v.setVec2(vB2);this.m_bodyB.c_velocity.w=wB;this.m_bodyC.c_velocity.v.setVec2(vC);this.m_bodyC.c_velocity.w=wC;this.m_bodyD.c_velocity.v.setVec2(vD);this.m_bodyD.c_velocity.w=wD};GearJoint2.prototype.solvePositionConstraints=function(step){var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var cC=this.m_bodyC.c_position.c;var aC=this.m_bodyC.c_position.a;var cD=this.m_bodyD.c_position.c;var aD=this.m_bodyD.c_position.a;var qA=Rot.neo(aA);var qB=Rot.neo(aB);var qC=Rot.neo(aC);var qD=Rot.neo(aD);var linearError=0;var coordinateA;var coordinateB;var JvAC;var JvBD;var JwA;var JwB;var JwC;var JwD;var mass=0;if(this.m_type1==RevoluteJoint.TYPE){JvAC=Vec2.zero();JwA=1;JwC=1;mass+=this.m_iA+this.m_iC;coordinateA=aA-aC-this.m_referenceAngleA}else{var u=Rot.mulVec2(qC,this.m_localAxisC);var rC=Rot.mulSub(qC,this.m_localAnchorC,this.m_lcC);var rA2=Rot.mulSub(qA,this.m_localAnchorA,this.m_lcA);JvAC=u;JwC=Vec2.crossVec2Vec2(rC,u);JwA=Vec2.crossVec2Vec2(rA2,u);mass+=this.m_mC+this.m_mA+this.m_iC*JwC*JwC+this.m_iA*JwA*JwA;var pC=Vec2.sub(this.m_localAnchorC,this.m_lcC);var pA2=Rot.mulTVec2(qC,Vec2.add(rA2,Vec2.sub(cA2,cC)));coordinateA=Vec2.dot(Vec2.sub(pA2,pC),this.m_localAxisC)}if(this.m_type2==RevoluteJoint.TYPE){JvBD=Vec2.zero();JwB=this.m_ratio;JwD=this.m_ratio;mass+=this.m_ratio*this.m_ratio*(this.m_iB+this.m_iD);coordinateB=aB-aD-this.m_referenceAngleB}else{var u=Rot.mulVec2(qD,this.m_localAxisD);var rD=Rot.mulSub(qD,this.m_localAnchorD,this.m_lcD);var rB2=Rot.mulSub(qB,this.m_localAnchorB,this.m_lcB);JvBD=Vec2.mulNumVec2(this.m_ratio,u);JwD=this.m_ratio*Vec2.crossVec2Vec2(rD,u);JwB=this.m_ratio*Vec2.crossVec2Vec2(rB2,u);mass+=this.m_ratio*this.m_ratio*(this.m_mD+this.m_mB)+this.m_iD*JwD*JwD+this.m_iB*JwB*JwB;var pD=Vec2.sub(this.m_localAnchorD,this.m_lcD);var pB2=Rot.mulTVec2(qD,Vec2.add(rB2,Vec2.sub(cB2,cD)));coordinateB=Vec2.dot(pB2,this.m_localAxisD)-Vec2.dot(pD,this.m_localAxisD)}var C=coordinateA+this.m_ratio*coordinateB-this.m_constant;var impulse=0;if(mass>0){impulse=-C/mass}cA2.addMul(this.m_mA*impulse,JvAC);aA+=this.m_iA*impulse*JwA;cB2.addMul(this.m_mB*impulse,JvBD);aB+=this.m_iB*impulse*JwB;cC.subMul(this.m_mC*impulse,JvAC);aC-=this.m_iC*impulse*JwC;cD.subMul(this.m_mD*impulse,JvBD);aD-=this.m_iD*impulse*JwD;this.m_bodyA.c_position.c.setVec2(cA2);this.m_bodyA.c_position.a=aA;this.m_bodyB.c_position.c.setVec2(cB2);this.m_bodyB.c_position.a=aB;this.m_bodyC.c_position.c.setVec2(cC);this.m_bodyC.c_position.a=aC;this.m_bodyD.c_position.c.setVec2(cD);this.m_bodyD.c_position.a=aD;return linearError<SettingsInternal.linearSlop};GearJoint2.TYPE="gear-joint";return GearJoint2}(Joint);var DEFAULTS$5={maxForce:1,maxTorque:1,correctionFactor:.3};var MotorJoint=function(_super){__extends(MotorJoint2,_super);function MotorJoint2(def,bodyA,bodyB){var _this=this;if(!(_this instanceof MotorJoint2)){return new MotorJoint2(def,bodyA,bodyB)}def=options(def,DEFAULTS$5);_this=_super.call(this,def,bodyA,bodyB)||this;bodyA=_this.m_bodyA;bodyB=_this.m_bodyB;_this.m_type=MotorJoint2.TYPE;_this.m_linearOffset=Vec2.isValid(def.linearOffset)?Vec2.clone(def.linearOffset):bodyA.getLocalPoint(bodyB.getPosition());_this.m_angularOffset=Number.isFinite(def.angularOffset)?def.angularOffset:bodyB.getAngle()-bodyA.getAngle();_this.m_linearImpulse=Vec2.zero();_this.m_angularImpulse=0;_this.m_maxForce=def.maxForce;_this.m_maxTorque=def.maxTorque;_this.m_correctionFactor=def.correctionFactor;return _this}MotorJoint2.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,maxForce:this.m_maxForce,maxTorque:this.m_maxTorque,correctionFactor:this.m_correctionFactor,linearOffset:this.m_linearOffset,angularOffset:this.m_angularOffset}};MotorJoint2._deserialize=function(data,world,restore){data=__assign({},data);data.bodyA=restore(Body,data.bodyA,world);data.bodyB=restore(Body,data.bodyB,world);var joint=new MotorJoint2(data);return joint};MotorJoint2.prototype._reset=function(def){if(Number.isFinite(def.angularOffset)){this.m_angularOffset=def.angularOffset}if(Number.isFinite(def.maxForce)){this.m_maxForce=def.maxForce}if(Number.isFinite(def.maxTorque)){this.m_maxTorque=def.maxTorque}if(Number.isFinite(def.correctionFactor)){this.m_correctionFactor=def.correctionFactor}if(Vec2.isValid(def.linearOffset)){this.m_linearOffset.set(def.linearOffset)}};MotorJoint2.prototype.setMaxForce=function(force){this.m_maxForce=force};MotorJoint2.prototype.getMaxForce=function(){return this.m_maxForce};MotorJoint2.prototype.setMaxTorque=function(torque){this.m_maxTorque=torque};MotorJoint2.prototype.getMaxTorque=function(){return this.m_maxTorque};MotorJoint2.prototype.setCorrectionFactor=function(factor){this.m_correctionFactor=factor};MotorJoint2.prototype.getCorrectionFactor=function(){return this.m_correctionFactor};MotorJoint2.prototype.setLinearOffset=function(linearOffset){if(linearOffset.x!=this.m_linearOffset.x||linearOffset.y!=this.m_linearOffset.y){this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_linearOffset.set(linearOffset)}};MotorJoint2.prototype.getLinearOffset=function(){return this.m_linearOffset};MotorJoint2.prototype.setAngularOffset=function(angularOffset){if(angularOffset!=this.m_angularOffset){this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_angularOffset=angularOffset}};MotorJoint2.prototype.getAngularOffset=function(){return this.m_angularOffset};MotorJoint2.prototype.getAnchorA=function(){return this.m_bodyA.getPosition()};MotorJoint2.prototype.getAnchorB=function(){return this.m_bodyB.getPosition()};MotorJoint2.prototype.getReactionForce=function(inv_dt){return Vec2.mulNumVec2(inv_dt,this.m_linearImpulse)};MotorJoint2.prototype.getReactionTorque=function(inv_dt){return inv_dt*this.m_angularImpulse};MotorJoint2.prototype.initVelocityConstraints=function(step){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter;this.m_localCenterB=this.m_bodyB.m_sweep.localCenter;this.m_invMassA=this.m_bodyA.m_invMass;this.m_invMassB=this.m_bodyB.m_invMass;this.m_invIA=this.m_bodyA.m_invI;this.m_invIB=this.m_bodyB.m_invI;var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var qA=Rot.neo(aA);var qB=Rot.neo(aB);this.m_rA=Rot.mulVec2(qA,Vec2.sub(this.m_linearOffset,this.m_localCenterA));this.m_rB=Rot.mulVec2(qB,Vec2.neg(this.m_localCenterB));var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var K=new Mat22;K.ex.x=mA+mB+iA*this.m_rA.y*this.m_rA.y+iB*this.m_rB.y*this.m_rB.y;K.ex.y=-iA*this.m_rA.x*this.m_rA.y-iB*this.m_rB.x*this.m_rB.y;K.ey.x=K.ex.y;K.ey.y=mA+mB+iA*this.m_rA.x*this.m_rA.x+iB*this.m_rB.x*this.m_rB.x;this.m_linearMass=K.getInverse();this.m_angularMass=iA+iB;if(this.m_angularMass>0){this.m_angularMass=1/this.m_angularMass}this.m_linearError=Vec2.zero();this.m_linearError.addCombine(1,cB2,1,this.m_rB);this.m_linearError.subCombine(1,cA2,1,this.m_rA);this.m_angularError=aB-aA-this.m_angularOffset;if(step.warmStarting){this.m_linearImpulse.mul(step.dtRatio);this.m_angularImpulse*=step.dtRatio;var P3=Vec2.neo(this.m_linearImpulse.x,this.m_linearImpulse.y);vA2.subMul(mA,P3);wA-=iA*(Vec2.crossVec2Vec2(this.m_rA,P3)+this.m_angularImpulse);vB2.addMul(mB,P3);wB+=iB*(Vec2.crossVec2Vec2(this.m_rB,P3)+this.m_angularImpulse)}else{this.m_linearImpulse.setZero();this.m_angularImpulse=0}this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};MotorJoint2.prototype.solveVelocityConstraints=function(step){var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var h=step.dt;var inv_h=step.inv_dt;{var Cdot=wB-wA+inv_h*this.m_correctionFactor*this.m_angularError;var impulse=-this.m_angularMass*Cdot;var oldImpulse=this.m_angularImpulse;var maxImpulse=h*this.m_maxTorque;this.m_angularImpulse=clamp(this.m_angularImpulse+impulse,-maxImpulse,maxImpulse);impulse=this.m_angularImpulse-oldImpulse;wA-=iA*impulse;wB+=iB*impulse}{var Cdot=Vec2.zero();Cdot.addCombine(1,vB2,1,Vec2.crossNumVec2(wB,this.m_rB));Cdot.subCombine(1,vA2,1,Vec2.crossNumVec2(wA,this.m_rA));Cdot.addMul(inv_h*this.m_correctionFactor,this.m_linearError);var impulse=Vec2.neg(Mat22.mulVec2(this.m_linearMass,Cdot));var oldImpulse=Vec2.clone(this.m_linearImpulse);this.m_linearImpulse.add(impulse);var maxImpulse=h*this.m_maxForce;this.m_linearImpulse.clamp(maxImpulse);impulse=Vec2.sub(this.m_linearImpulse,oldImpulse);vA2.subMul(mA,impulse);wA-=iA*Vec2.crossVec2Vec2(this.m_rA,impulse);vB2.addMul(mB,impulse);wB+=iB*Vec2.crossVec2Vec2(this.m_rB,impulse)}this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};MotorJoint2.prototype.solvePositionConstraints=function(step){return true};MotorJoint2.TYPE="motor-joint";return MotorJoint2}(Joint);var math_PI$2=Math.PI;var DEFAULTS$4={maxForce:0,frequencyHz:5,dampingRatio:.7};var MouseJoint=function(_super){__extends(MouseJoint2,_super);function MouseJoint2(def,bodyA,bodyB,target){var _this=this;if(!(_this instanceof MouseJoint2)){return new MouseJoint2(def,bodyA,bodyB,target)}def=options(def,DEFAULTS$4);_this=_super.call(this,def,bodyA,bodyB)||this;bodyA=_this.m_bodyA;bodyB=_this.m_bodyB;_this.m_type=MouseJoint2.TYPE;if(Vec2.isValid(target)){_this.m_targetA=Vec2.clone(target)}else if(Vec2.isValid(def.target)){_this.m_targetA=Vec2.clone(def.target)}else{_this.m_targetA=Vec2.zero()}_this.m_localAnchorB=Transform.mulTVec2(bodyB.getTransform(),_this.m_targetA);_this.m_maxForce=def.maxForce;_this.m_impulse=Vec2.zero();_this.m_frequencyHz=def.frequencyHz;_this.m_dampingRatio=def.dampingRatio;_this.m_beta=0;_this.m_gamma=0;_this.m_rB=Vec2.zero();_this.m_localCenterB=Vec2.zero();_this.m_invMassB=0;_this.m_invIB=0;_this.m_mass=new Mat22;_this.m_C=Vec2.zero();return _this}MouseJoint2.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,target:this.m_targetA,maxForce:this.m_maxForce,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,_localAnchorB:this.m_localAnchorB}};MouseJoint2._deserialize=function(data,world,restore){data=__assign({},data);data.bodyA=restore(Body,data.bodyA,world);data.bodyB=restore(Body,data.bodyB,world);data.target=Vec2.clone(data.target);var joint=new MouseJoint2(data);if(data._localAnchorB){joint.m_localAnchorB=data._localAnchorB}return joint};MouseJoint2.prototype._reset=function(def){if(Number.isFinite(def.maxForce)){this.m_maxForce=def.maxForce}if(Number.isFinite(def.frequencyHz)){this.m_frequencyHz=def.frequencyHz}if(Number.isFinite(def.dampingRatio)){this.m_dampingRatio=def.dampingRatio}};MouseJoint2.prototype.setTarget=function(target){if(Vec2.areEqual(target,this.m_targetA))return;this.m_bodyB.setAwake(true);this.m_targetA.set(target)};MouseJoint2.prototype.getTarget=function(){return this.m_targetA};MouseJoint2.prototype.setMaxForce=function(force){this.m_maxForce=force};MouseJoint2.prototype.getMaxForce=function(){return this.m_maxForce};MouseJoint2.prototype.setFrequency=function(hz){this.m_frequencyHz=hz};MouseJoint2.prototype.getFrequency=function(){return this.m_frequencyHz};MouseJoint2.prototype.setDampingRatio=function(ratio){this.m_dampingRatio=ratio};MouseJoint2.prototype.getDampingRatio=function(){return this.m_dampingRatio};MouseJoint2.prototype.getAnchorA=function(){return Vec2.clone(this.m_targetA)};MouseJoint2.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)};MouseJoint2.prototype.getReactionForce=function(inv_dt){return Vec2.mulNumVec2(inv_dt,this.m_impulse)};MouseJoint2.prototype.getReactionTorque=function(inv_dt){return inv_dt*0};MouseJoint2.prototype.shiftOrigin=function(newOrigin){this.m_targetA.sub(newOrigin)};MouseJoint2.prototype.initVelocityConstraints=function(step){this.m_localCenterB=this.m_bodyB.m_sweep.localCenter;this.m_invMassB=this.m_bodyB.m_invMass;this.m_invIB=this.m_bodyB.m_invI;var position=this.m_bodyB.c_position;var velocity=this.m_bodyB.c_velocity;var cB2=position.c;var aB=position.a;var vB2=velocity.v;var wB=velocity.w;var qB=Rot.neo(aB);var mass=this.m_bodyB.getMass();var omega=2*math_PI$2*this.m_frequencyHz;var d2=2*mass*this.m_dampingRatio*omega;var k=mass*(omega*omega);var h=step.dt;this.m_gamma=h*(d2+h*k);if(this.m_gamma!=0){this.m_gamma=1/this.m_gamma}this.m_beta=h*k*this.m_gamma;this.m_rB=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));var K=new Mat22;K.ex.x=this.m_invMassB+this.m_invIB*this.m_rB.y*this.m_rB.y+this.m_gamma;K.ex.y=-this.m_invIB*this.m_rB.x*this.m_rB.y;K.ey.x=K.ex.y;K.ey.y=this.m_invMassB+this.m_invIB*this.m_rB.x*this.m_rB.x+this.m_gamma;this.m_mass=K.getInverse();this.m_C.setVec2(cB2);this.m_C.addCombine(1,this.m_rB,-1,this.m_targetA);this.m_C.mul(this.m_beta);wB*=.98;if(step.warmStarting){this.m_impulse.mul(step.dtRatio);vB2.addMul(this.m_invMassB,this.m_impulse);wB+=this.m_invIB*Vec2.crossVec2Vec2(this.m_rB,this.m_impulse)}else{this.m_impulse.setZero()}velocity.v.setVec2(vB2);velocity.w=wB};MouseJoint2.prototype.solveVelocityConstraints=function(step){var velocity=this.m_bodyB.c_velocity;var vB2=Vec2.clone(velocity.v);var wB=velocity.w;var Cdot=Vec2.crossNumVec2(wB,this.m_rB);Cdot.add(vB2);Cdot.addCombine(1,this.m_C,this.m_gamma,this.m_impulse);Cdot.neg();var impulse=Mat22.mulVec2(this.m_mass,Cdot);var oldImpulse=Vec2.clone(this.m_impulse);this.m_impulse.add(impulse);var maxImpulse=step.dt*this.m_maxForce;this.m_impulse.clamp(maxImpulse);impulse=Vec2.sub(this.m_impulse,oldImpulse);vB2.addMul(this.m_invMassB,impulse);wB+=this.m_invIB*Vec2.crossVec2Vec2(this.m_rB,impulse);velocity.v.setVec2(vB2);velocity.w=wB};MouseJoint2.prototype.solvePositionConstraints=function(step){return true};MouseJoint2.TYPE="mouse-joint";return MouseJoint2}(Joint);var math_abs$2=Math.abs;var DEFAULTS$3={collideConnected:true};var PulleyJoint=function(_super){__extends(PulleyJoint2,_super);function PulleyJoint2(def,bodyA,bodyB,groundA,groundB,anchorA,anchorB,ratio){var _this=this;if(!(_this instanceof PulleyJoint2)){return new PulleyJoint2(def,bodyA,bodyB,groundA,groundB,anchorA,anchorB,ratio)}def=options(def,DEFAULTS$3);_this=_super.call(this,def,bodyA,bodyB)||this;bodyA=_this.m_bodyA;bodyB=_this.m_bodyB;_this.m_type=PulleyJoint2.TYPE;_this.m_groundAnchorA=Vec2.clone(groundA?groundA:def.groundAnchorA||Vec2.neo(-1,1));_this.m_groundAnchorB=Vec2.clone(groundB?groundB:def.groundAnchorB||Vec2.neo(1,1));_this.m_localAnchorA=Vec2.clone(anchorA?bodyA.getLocalPoint(anchorA):def.localAnchorA||Vec2.neo(-1,0));_this.m_localAnchorB=Vec2.clone(anchorB?bodyB.getLocalPoint(anchorB):def.localAnchorB||Vec2.neo(1,0));_this.m_lengthA=Number.isFinite(def.lengthA)?def.lengthA:Vec2.distance(anchorA,groundA);_this.m_lengthB=Number.isFinite(def.lengthB)?def.lengthB:Vec2.distance(anchorB,groundB);_this.m_ratio=Number.isFinite(ratio)?ratio:def.ratio;_this.m_constant=_this.m_lengthA+_this.m_ratio*_this.m_lengthB;_this.m_impulse=0;return _this}PulleyJoint2.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,groundAnchorA:this.m_groundAnchorA,groundAnchorB:this.m_groundAnchorB,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,lengthA:this.m_lengthA,lengthB:this.m_lengthB,ratio:this.m_ratio}};PulleyJoint2._deserialize=function(data,world,restore){data=__assign({},data);data.bodyA=restore(Body,data.bodyA,world);data.bodyB=restore(Body,data.bodyB,world);var joint=new PulleyJoint2(data);return joint};PulleyJoint2.prototype._reset=function(def){if(Vec2.isValid(def.groundAnchorA)){this.m_groundAnchorA.set(def.groundAnchorA)}if(Vec2.isValid(def.groundAnchorB)){this.m_groundAnchorB.set(def.groundAnchorB)}if(Vec2.isValid(def.localAnchorA)){this.m_localAnchorA.set(def.localAnchorA)}else if(Vec2.isValid(def.anchorA)){this.m_localAnchorA.set(this.m_bodyA.getLocalPoint(def.anchorA))}if(Vec2.isValid(def.localAnchorB)){this.m_localAnchorB.set(def.localAnchorB)}else if(Vec2.isValid(def.anchorB)){this.m_localAnchorB.set(this.m_bodyB.getLocalPoint(def.anchorB))}if(Number.isFinite(def.lengthA)){this.m_lengthA=def.lengthA}if(Number.isFinite(def.lengthB)){this.m_lengthB=def.lengthB}if(Number.isFinite(def.ratio)){this.m_ratio=def.ratio}};PulleyJoint2.prototype.getGroundAnchorA=function(){return this.m_groundAnchorA};PulleyJoint2.prototype.getGroundAnchorB=function(){return this.m_groundAnchorB};PulleyJoint2.prototype.getLengthA=function(){return this.m_lengthA};PulleyJoint2.prototype.getLengthB=function(){return this.m_lengthB};PulleyJoint2.prototype.getRatio=function(){return this.m_ratio};PulleyJoint2.prototype.getCurrentLengthA=function(){var p=this.m_bodyA.getWorldPoint(this.m_localAnchorA);var s2=this.m_groundAnchorA;return Vec2.distance(p,s2)};PulleyJoint2.prototype.getCurrentLengthB=function(){var p=this.m_bodyB.getWorldPoint(this.m_localAnchorB);var s2=this.m_groundAnchorB;return Vec2.distance(p,s2)};PulleyJoint2.prototype.shiftOrigin=function(newOrigin){this.m_groundAnchorA.sub(newOrigin);this.m_groundAnchorB.sub(newOrigin)};PulleyJoint2.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)};PulleyJoint2.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)};PulleyJoint2.prototype.getReactionForce=function(inv_dt){return Vec2.mulNumVec2(this.m_impulse,this.m_uB).mul(inv_dt)};PulleyJoint2.prototype.getReactionTorque=function(inv_dt){return 0};PulleyJoint2.prototype.initVelocityConstraints=function(step){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter;this.m_localCenterB=this.m_bodyB.m_sweep.localCenter;this.m_invMassA=this.m_bodyA.m_invMass;this.m_invMassB=this.m_bodyB.m_invMass;this.m_invIA=this.m_bodyA.m_invI;this.m_invIB=this.m_bodyB.m_invI;var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var qA=Rot.neo(aA);var qB=Rot.neo(aB);this.m_rA=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));this.m_rB=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));this.m_uA=Vec2.sub(Vec2.add(cA2,this.m_rA),this.m_groundAnchorA);this.m_uB=Vec2.sub(Vec2.add(cB2,this.m_rB),this.m_groundAnchorB);var lengthA=this.m_uA.length();var lengthB=this.m_uB.length();if(lengthA>10*SettingsInternal.linearSlop){this.m_uA.mul(1/lengthA)}else{this.m_uA.setZero()}if(lengthB>10*SettingsInternal.linearSlop){this.m_uB.mul(1/lengthB)}else{this.m_uB.setZero()}var ruA=Vec2.crossVec2Vec2(this.m_rA,this.m_uA);var ruB=Vec2.crossVec2Vec2(this.m_rB,this.m_uB);var mA=this.m_invMassA+this.m_invIA*ruA*ruA;var mB=this.m_invMassB+this.m_invIB*ruB*ruB;this.m_mass=mA+this.m_ratio*this.m_ratio*mB;if(this.m_mass>0){this.m_mass=1/this.m_mass}if(step.warmStarting){this.m_impulse*=step.dtRatio;var PA=Vec2.mulNumVec2(-this.m_impulse,this.m_uA);var PB=Vec2.mulNumVec2(-this.m_ratio*this.m_impulse,this.m_uB);vA2.addMul(this.m_invMassA,PA);wA+=this.m_invIA*Vec2.crossVec2Vec2(this.m_rA,PA);vB2.addMul(this.m_invMassB,PB);wB+=this.m_invIB*Vec2.crossVec2Vec2(this.m_rB,PB)}else{this.m_impulse=0}this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};PulleyJoint2.prototype.solveVelocityConstraints=function(step){var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var vpA=Vec2.add(vA2,Vec2.crossNumVec2(wA,this.m_rA));var vpB=Vec2.add(vB2,Vec2.crossNumVec2(wB,this.m_rB));var Cdot=-Vec2.dot(this.m_uA,vpA)-this.m_ratio*Vec2.dot(this.m_uB,vpB);var impulse=-this.m_mass*Cdot;this.m_impulse+=impulse;var PA=Vec2.mulNumVec2(-impulse,this.m_uA);var PB=Vec2.mulNumVec2(-this.m_ratio*impulse,this.m_uB);vA2.addMul(this.m_invMassA,PA);wA+=this.m_invIA*Vec2.crossVec2Vec2(this.m_rA,PA);vB2.addMul(this.m_invMassB,PB);wB+=this.m_invIB*Vec2.crossVec2Vec2(this.m_rB,PB);this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};PulleyJoint2.prototype.solvePositionConstraints=function(step){var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var qA=Rot.neo(aA);var qB=Rot.neo(aB);var rA2=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));var rB2=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));var uA=Vec2.sub(Vec2.add(cA2,this.m_rA),this.m_groundAnchorA);var uB=Vec2.sub(Vec2.add(cB2,this.m_rB),this.m_groundAnchorB);var lengthA=uA.length();var lengthB=uB.length();if(lengthA>10*SettingsInternal.linearSlop){uA.mul(1/lengthA)}else{uA.setZero()}if(lengthB>10*SettingsInternal.linearSlop){uB.mul(1/lengthB)}else{uB.setZero()}var ruA=Vec2.crossVec2Vec2(rA2,uA);var ruB=Vec2.crossVec2Vec2(rB2,uB);var mA=this.m_invMassA+this.m_invIA*ruA*ruA;var mB=this.m_invMassB+this.m_invIB*ruB*ruB;var mass=mA+this.m_ratio*this.m_ratio*mB;if(mass>0){mass=1/mass}var C=this.m_constant-lengthA-this.m_ratio*lengthB;var linearError=math_abs$2(C);var impulse=-mass*C;var PA=Vec2.mulNumVec2(-impulse,uA);var PB=Vec2.mulNumVec2(-this.m_ratio*impulse,uB);cA2.addMul(this.m_invMassA,PA);aA+=this.m_invIA*Vec2.crossVec2Vec2(rA2,PA);cB2.addMul(this.m_invMassB,PB);aB+=this.m_invIB*Vec2.crossVec2Vec2(rB2,PB);this.m_bodyA.c_position.c=cA2;this.m_bodyA.c_position.a=aA;this.m_bodyB.c_position.c=cB2;this.m_bodyB.c_position.a=aB;return linearError<SettingsInternal.linearSlop};PulleyJoint2.TYPE="pulley-joint";return PulleyJoint2}(Joint);var math_min$1=Math.min;var LimitState;(function(LimitState2){LimitState2[LimitState2["inactiveLimit"]=0]="inactiveLimit";LimitState2[LimitState2["atLowerLimit"]=1]="atLowerLimit";LimitState2[LimitState2["atUpperLimit"]=2]="atUpperLimit";LimitState2[LimitState2["equalLimits"]=3]="equalLimits"})(LimitState||(LimitState={}));var DEFAULTS$2={maxLength:0};var RopeJoint=function(_super){__extends(RopeJoint2,_super);function RopeJoint2(def,bodyA,bodyB,anchor){var _this=this;if(!(_this instanceof RopeJoint2)){return new RopeJoint2(def,bodyA,bodyB,anchor)}def=options(def,DEFAULTS$2);_this=_super.call(this,def,bodyA,bodyB)||this;bodyA=_this.m_bodyA;bodyB=_this.m_bodyB;_this.m_type=RopeJoint2.TYPE;_this.m_localAnchorA=Vec2.clone(anchor?bodyA.getLocalPoint(anchor):def.localAnchorA||Vec2.neo(-1,0));_this.m_localAnchorB=Vec2.clone(anchor?bodyB.getLocalPoint(anchor):def.localAnchorB||Vec2.neo(1,0));_this.m_maxLength=def.maxLength;_this.m_mass=0;_this.m_impulse=0;_this.m_length=0;_this.m_state=LimitState.inactiveLimit;return _this}RopeJoint2.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,maxLength:this.m_maxLength}};RopeJoint2._deserialize=function(data,world,restore){data=__assign({},data);data.bodyA=restore(Body,data.bodyA,world);data.bodyB=restore(Body,data.bodyB,world);var joint=new RopeJoint2(data);return joint};RopeJoint2.prototype._reset=function(def){if(Number.isFinite(def.maxLength)){this.m_maxLength=def.maxLength}};RopeJoint2.prototype.getLocalAnchorA=function(){return this.m_localAnchorA};RopeJoint2.prototype.getLocalAnchorB=function(){return this.m_localAnchorB};RopeJoint2.prototype.setMaxLength=function(length){this.m_maxLength=length};RopeJoint2.prototype.getMaxLength=function(){return this.m_maxLength};RopeJoint2.prototype.getLimitState=function(){return this.m_state};RopeJoint2.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)};RopeJoint2.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)};RopeJoint2.prototype.getReactionForce=function(inv_dt){return Vec2.mulNumVec2(this.m_impulse,this.m_u).mul(inv_dt)};RopeJoint2.prototype.getReactionTorque=function(inv_dt){return 0};RopeJoint2.prototype.initVelocityConstraints=function(step){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter;this.m_localCenterB=this.m_bodyB.m_sweep.localCenter;this.m_invMassA=this.m_bodyA.m_invMass;this.m_invMassB=this.m_bodyB.m_invMass;this.m_invIA=this.m_bodyA.m_invI;this.m_invIB=this.m_bodyB.m_invI;var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var qA=Rot.neo(aA);var qB=Rot.neo(aB);this.m_rA=Rot.mulSub(qA,this.m_localAnchorA,this.m_localCenterA);this.m_rB=Rot.mulSub(qB,this.m_localAnchorB,this.m_localCenterB);this.m_u=Vec2.zero();this.m_u.addCombine(1,cB2,1,this.m_rB);this.m_u.subCombine(1,cA2,1,this.m_rA);this.m_length=this.m_u.length();var C=this.m_length-this.m_maxLength;if(C>0){this.m_state=LimitState.atUpperLimit}else{this.m_state=LimitState.inactiveLimit}if(this.m_length>SettingsInternal.linearSlop){this.m_u.mul(1/this.m_length)}else{this.m_u.setZero();this.m_mass=0;this.m_impulse=0;return}var crA=Vec2.crossVec2Vec2(this.m_rA,this.m_u);var crB=Vec2.crossVec2Vec2(this.m_rB,this.m_u);var invMass=this.m_invMassA+this.m_invIA*crA*crA+this.m_invMassB+this.m_invIB*crB*crB;this.m_mass=invMass!=0?1/invMass:0;if(step.warmStarting){this.m_impulse*=step.dtRatio;var P3=Vec2.mulNumVec2(this.m_impulse,this.m_u);vA2.subMul(this.m_invMassA,P3);wA-=this.m_invIA*Vec2.crossVec2Vec2(this.m_rA,P3);vB2.addMul(this.m_invMassB,P3);wB+=this.m_invIB*Vec2.crossVec2Vec2(this.m_rB,P3)}else{this.m_impulse=0}this.m_bodyA.c_velocity.v.setVec2(vA2);this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v.setVec2(vB2);this.m_bodyB.c_velocity.w=wB};RopeJoint2.prototype.solveVelocityConstraints=function(step){var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var vpA=Vec2.addCrossNumVec2(vA2,wA,this.m_rA);var vpB=Vec2.addCrossNumVec2(vB2,wB,this.m_rB);var C=this.m_length-this.m_maxLength;var Cdot=Vec2.dot(this.m_u,Vec2.sub(vpB,vpA));if(C<0){Cdot+=step.inv_dt*C}var impulse=-this.m_mass*Cdot;var oldImpulse=this.m_impulse;this.m_impulse=math_min$1(0,this.m_impulse+impulse);impulse=this.m_impulse-oldImpulse;var P3=Vec2.mulNumVec2(impulse,this.m_u);vA2.subMul(this.m_invMassA,P3);wA-=this.m_invIA*Vec2.crossVec2Vec2(this.m_rA,P3);vB2.addMul(this.m_invMassB,P3);wB+=this.m_invIB*Vec2.crossVec2Vec2(this.m_rB,P3);this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};RopeJoint2.prototype.solvePositionConstraints=function(step){var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var qA=Rot.neo(aA);var qB=Rot.neo(aB);var rA2=Rot.mulSub(qA,this.m_localAnchorA,this.m_localCenterA);var rB2=Rot.mulSub(qB,this.m_localAnchorB,this.m_localCenterB);var u=Vec2.zero();u.addCombine(1,cB2,1,rB2);u.subCombine(1,cA2,1,rA2);var length=u.normalize();var C=length-this.m_maxLength;C=clamp(C,0,SettingsInternal.maxLinearCorrection);var impulse=-this.m_mass*C;var P3=Vec2.mulNumVec2(impulse,u);cA2.subMul(this.m_invMassA,P3);aA-=this.m_invIA*Vec2.crossVec2Vec2(rA2,P3);cB2.addMul(this.m_invMassB,P3);aB+=this.m_invIB*Vec2.crossVec2Vec2(rB2,P3);this.m_bodyA.c_position.c.setVec2(cA2);this.m_bodyA.c_position.a=aA;this.m_bodyB.c_position.c.setVec2(cB2);this.m_bodyB.c_position.a=aB;return length-this.m_maxLength<SettingsInternal.linearSlop};RopeJoint2.TYPE="rope-joint";return RopeJoint2}(Joint);var math_abs$1=Math.abs;var math_PI$1=Math.PI;var DEFAULTS$1={frequencyHz:0,dampingRatio:0};var WeldJoint=function(_super){__extends(WeldJoint2,_super);function WeldJoint2(def,bodyA,bodyB,anchor){var _this=this;if(!(_this instanceof WeldJoint2)){return new WeldJoint2(def,bodyA,bodyB,anchor)}def=options(def,DEFAULTS$1);_this=_super.call(this,def,bodyA,bodyB)||this;bodyA=_this.m_bodyA;bodyB=_this.m_bodyB;_this.m_type=WeldJoint2.TYPE;_this.m_localAnchorA=Vec2.clone(anchor?bodyA.getLocalPoint(anchor):def.localAnchorA||Vec2.zero());_this.m_localAnchorB=Vec2.clone(anchor?bodyB.getLocalPoint(anchor):def.localAnchorB||Vec2.zero());_this.m_referenceAngle=Number.isFinite(def.referenceAngle)?def.referenceAngle:bodyB.getAngle()-bodyA.getAngle();_this.m_frequencyHz=def.frequencyHz;_this.m_dampingRatio=def.dampingRatio;_this.m_impulse=new Vec3;_this.m_bias=0;_this.m_gamma=0;_this.m_mass=new Mat33;return _this}WeldJoint2.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,referenceAngle:this.m_referenceAngle}};WeldJoint2._deserialize=function(data,world,restore){data=__assign({},data);data.bodyA=restore(Body,data.bodyA,world);data.bodyB=restore(Body,data.bodyB,world);var joint=new WeldJoint2(data);return joint};WeldJoint2.prototype._reset=function(def){if(def.anchorA){this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(def.anchorA))}else if(def.localAnchorA){this.m_localAnchorA.setVec2(def.localAnchorA)}if(def.anchorB){this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(def.anchorB))}else if(def.localAnchorB){this.m_localAnchorB.setVec2(def.localAnchorB)}if(Number.isFinite(def.frequencyHz)){this.m_frequencyHz=def.frequencyHz}if(Number.isFinite(def.dampingRatio)){this.m_dampingRatio=def.dampingRatio}};WeldJoint2.prototype.getLocalAnchorA=function(){return this.m_localAnchorA};WeldJoint2.prototype.getLocalAnchorB=function(){return this.m_localAnchorB};WeldJoint2.prototype.getReferenceAngle=function(){return this.m_referenceAngle};WeldJoint2.prototype.setFrequency=function(hz){this.m_frequencyHz=hz};WeldJoint2.prototype.getFrequency=function(){return this.m_frequencyHz};WeldJoint2.prototype.setDampingRatio=function(ratio){this.m_dampingRatio=ratio};WeldJoint2.prototype.getDampingRatio=function(){return this.m_dampingRatio};WeldJoint2.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)};WeldJoint2.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)};WeldJoint2.prototype.getReactionForce=function(inv_dt){return Vec2.neo(this.m_impulse.x,this.m_impulse.y).mul(inv_dt)};WeldJoint2.prototype.getReactionTorque=function(inv_dt){return inv_dt*this.m_impulse.z};WeldJoint2.prototype.initVelocityConstraints=function(step){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter;this.m_localCenterB=this.m_bodyB.m_sweep.localCenter;this.m_invMassA=this.m_bodyA.m_invMass;this.m_invMassB=this.m_bodyB.m_invMass;this.m_invIA=this.m_bodyA.m_invI;this.m_invIB=this.m_bodyB.m_invI;var aA=this.m_bodyA.c_position.a;var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var aB=this.m_bodyB.c_position.a;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var qA=Rot.neo(aA);var qB=Rot.neo(aB);this.m_rA=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));this.m_rB=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var K=new Mat33;K.ex.x=mA+mB+this.m_rA.y*this.m_rA.y*iA+this.m_rB.y*this.m_rB.y*iB;K.ey.x=-this.m_rA.y*this.m_rA.x*iA-this.m_rB.y*this.m_rB.x*iB;K.ez.x=-this.m_rA.y*iA-this.m_rB.y*iB;K.ex.y=K.ey.x;K.ey.y=mA+mB+this.m_rA.x*this.m_rA.x*iA+this.m_rB.x*this.m_rB.x*iB;K.ez.y=this.m_rA.x*iA+this.m_rB.x*iB;K.ex.z=K.ez.x;K.ey.z=K.ez.y;K.ez.z=iA+iB;if(this.m_frequencyHz>0){K.getInverse22(this.m_mass);var invM=iA+iB;var m=invM>0?1/invM:0;var C=aB-aA-this.m_referenceAngle;var omega=2*math_PI$1*this.m_frequencyHz;var d2=2*m*this.m_dampingRatio*omega;var k=m*omega*omega;var h=step.dt;this.m_gamma=h*(d2+h*k);this.m_gamma=this.m_gamma!=0?1/this.m_gamma:0;this.m_bias=C*h*k*this.m_gamma;invM+=this.m_gamma;this.m_mass.ez.z=invM!=0?1/invM:0}else if(K.ez.z==0){K.getInverse22(this.m_mass);this.m_gamma=0;this.m_bias=0}else{K.getSymInverse33(this.m_mass);this.m_gamma=0;this.m_bias=0}if(step.warmStarting){this.m_impulse.mul(step.dtRatio);var P3=Vec2.neo(this.m_impulse.x,this.m_impulse.y);vA2.subMul(mA,P3);wA-=iA*(Vec2.crossVec2Vec2(this.m_rA,P3)+this.m_impulse.z);vB2.addMul(mB,P3);wB+=iB*(Vec2.crossVec2Vec2(this.m_rB,P3)+this.m_impulse.z)}else{this.m_impulse.setZero()}this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};WeldJoint2.prototype.solveVelocityConstraints=function(step){var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;if(this.m_frequencyHz>0){var Cdot2=wB-wA;var impulse2=-this.m_mass.ez.z*(Cdot2+this.m_bias+this.m_gamma*this.m_impulse.z);this.m_impulse.z+=impulse2;wA-=iA*impulse2;wB+=iB*impulse2;var Cdot1=Vec2.zero();Cdot1.addCombine(1,vB2,1,Vec2.crossNumVec2(wB,this.m_rB));Cdot1.subCombine(1,vA2,1,Vec2.crossNumVec2(wA,this.m_rA));var impulse1=Vec2.neg(Mat33.mulVec2(this.m_mass,Cdot1));this.m_impulse.x+=impulse1.x;this.m_impulse.y+=impulse1.y;var P3=Vec2.clone(impulse1);vA2.subMul(mA,P3);wA-=iA*Vec2.crossVec2Vec2(this.m_rA,P3);vB2.addMul(mB,P3);wB+=iB*Vec2.crossVec2Vec2(this.m_rB,P3)}else{var Cdot1=Vec2.zero();Cdot1.addCombine(1,vB2,1,Vec2.crossNumVec2(wB,this.m_rB));Cdot1.subCombine(1,vA2,1,Vec2.crossNumVec2(wA,this.m_rA));var Cdot2=wB-wA;var Cdot=new Vec3(Cdot1.x,Cdot1.y,Cdot2);var impulse=Vec3.neg(Mat33.mulVec3(this.m_mass,Cdot));this.m_impulse.add(impulse);var P3=Vec2.neo(impulse.x,impulse.y);vA2.subMul(mA,P3);wA-=iA*(Vec2.crossVec2Vec2(this.m_rA,P3)+impulse.z);vB2.addMul(mB,P3);wB+=iB*(Vec2.crossVec2Vec2(this.m_rB,P3)+impulse.z)}this.m_bodyA.c_velocity.v=vA2;this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v=vB2;this.m_bodyB.c_velocity.w=wB};WeldJoint2.prototype.solvePositionConstraints=function(step){var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var qA=Rot.neo(aA);var qB=Rot.neo(aB);var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var rA2=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));var rB2=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));var positionError;var angularError;var K=new Mat33;K.ex.x=mA+mB+rA2.y*rA2.y*iA+rB2.y*rB2.y*iB;K.ey.x=-rA2.y*rA2.x*iA-rB2.y*rB2.x*iB;K.ez.x=-rA2.y*iA-rB2.y*iB;K.ex.y=K.ey.x;K.ey.y=mA+mB+rA2.x*rA2.x*iA+rB2.x*rB2.x*iB;K.ez.y=rA2.x*iA+rB2.x*iB;K.ex.z=K.ez.x;K.ey.z=K.ez.y;K.ez.z=iA+iB;if(this.m_frequencyHz>0){var C1=Vec2.zero();C1.addCombine(1,cB2,1,rB2);C1.subCombine(1,cA2,1,rA2);positionError=C1.length();angularError=0;var P3=Vec2.neg(K.solve22(C1));cA2.subMul(mA,P3);aA-=iA*Vec2.crossVec2Vec2(rA2,P3);cB2.addMul(mB,P3);aB+=iB*Vec2.crossVec2Vec2(rB2,P3)}else{var C1=Vec2.zero();C1.addCombine(1,cB2,1,rB2);C1.subCombine(1,cA2,1,rA2);var C2=aB-aA-this.m_referenceAngle;positionError=C1.length();angularError=math_abs$1(C2);var C=new Vec3(C1.x,C1.y,C2);var impulse=new Vec3;if(K.ez.z>0){impulse=Vec3.neg(K.solve33(C))}else{var impulse2=Vec2.neg(K.solve22(C1));impulse.set(impulse2.x,impulse2.y,0)}var P3=Vec2.neo(impulse.x,impulse.y);cA2.subMul(mA,P3);aA-=iA*(Vec2.crossVec2Vec2(rA2,P3)+impulse.z);cB2.addMul(mB,P3);aB+=iB*(Vec2.crossVec2Vec2(rB2,P3)+impulse.z)}this.m_bodyA.c_position.c=cA2;this.m_bodyA.c_position.a=aA;this.m_bodyB.c_position.c=cB2;this.m_bodyB.c_position.a=aB;return positionError<=SettingsInternal.linearSlop&&angularError<=SettingsInternal.angularSlop};WeldJoint2.TYPE="weld-joint";return WeldJoint2}(Joint);var math_abs=Math.abs;var math_PI=Math.PI;var DEFAULTS={enableMotor:false,maxMotorTorque:0,motorSpeed:0,frequencyHz:2,dampingRatio:.7};var WheelJoint=function(_super){__extends(WheelJoint2,_super);function WheelJoint2(def,bodyA,bodyB,anchor,axis){var _this=this;if(!(_this instanceof WheelJoint2)){return new WheelJoint2(def,bodyA,bodyB,anchor,axis)}def=options(def,DEFAULTS);_this=_super.call(this,def,bodyA,bodyB)||this;bodyA=_this.m_bodyA;bodyB=_this.m_bodyB;_this.m_ax=Vec2.zero();_this.m_ay=Vec2.zero();_this.m_type=WheelJoint2.TYPE;_this.m_localAnchorA=Vec2.clone(anchor?bodyA.getLocalPoint(anchor):def.localAnchorA||Vec2.zero());_this.m_localAnchorB=Vec2.clone(anchor?bodyB.getLocalPoint(anchor):def.localAnchorB||Vec2.zero());if(Vec2.isValid(axis)){_this.m_localXAxisA=bodyA.getLocalVector(axis)}else if(Vec2.isValid(def.localAxisA)){_this.m_localXAxisA=Vec2.clone(def.localAxisA)}else if(Vec2.isValid(def.localAxis)){_this.m_localXAxisA=Vec2.clone(def.localAxis)}else{_this.m_localXAxisA=Vec2.neo(1,0)}_this.m_localYAxisA=Vec2.crossNumVec2(1,_this.m_localXAxisA);_this.m_mass=0;_this.m_impulse=0;_this.m_motorMass=0;_this.m_motorImpulse=0;_this.m_springMass=0;_this.m_springImpulse=0;_this.m_maxMotorTorque=def.maxMotorTorque;_this.m_motorSpeed=def.motorSpeed;_this.m_enableMotor=def.enableMotor;_this.m_frequencyHz=def.frequencyHz;_this.m_dampingRatio=def.dampingRatio;_this.m_bias=0;_this.m_gamma=0;return _this}WheelJoint2.prototype._serialize=function(){return{type:this.m_type,bodyA:this.m_bodyA,bodyB:this.m_bodyB,collideConnected:this.m_collideConnected,enableMotor:this.m_enableMotor,maxMotorTorque:this.m_maxMotorTorque,motorSpeed:this.m_motorSpeed,frequencyHz:this.m_frequencyHz,dampingRatio:this.m_dampingRatio,localAnchorA:this.m_localAnchorA,localAnchorB:this.m_localAnchorB,localAxisA:this.m_localXAxisA}};WheelJoint2._deserialize=function(data,world,restore){data=__assign({},data);data.bodyA=restore(Body,data.bodyA,world);data.bodyB=restore(Body,data.bodyB,world);var joint=new WheelJoint2(data);return joint};WheelJoint2.prototype._reset=function(def){if(def.anchorA){this.m_localAnchorA.setVec2(this.m_bodyA.getLocalPoint(def.anchorA))}else if(def.localAnchorA){this.m_localAnchorA.setVec2(def.localAnchorA)}if(def.anchorB){this.m_localAnchorB.setVec2(this.m_bodyB.getLocalPoint(def.anchorB))}else if(def.localAnchorB){this.m_localAnchorB.setVec2(def.localAnchorB)}if(def.localAxisA){this.m_localXAxisA.setVec2(def.localAxisA);this.m_localYAxisA.setVec2(Vec2.crossNumVec2(1,def.localAxisA))}if(def.enableMotor!==void 0){this.m_enableMotor=def.enableMotor}if(Number.isFinite(def.maxMotorTorque)){this.m_maxMotorTorque=def.maxMotorTorque}if(Number.isFinite(def.motorSpeed)){this.m_motorSpeed=def.motorSpeed}if(Number.isFinite(def.frequencyHz)){this.m_frequencyHz=def.frequencyHz}if(Number.isFinite(def.dampingRatio)){this.m_dampingRatio=def.dampingRatio}};WheelJoint2.prototype.getLocalAnchorA=function(){return this.m_localAnchorA};WheelJoint2.prototype.getLocalAnchorB=function(){return this.m_localAnchorB};WheelJoint2.prototype.getLocalAxisA=function(){return this.m_localXAxisA};WheelJoint2.prototype.getJointTranslation=function(){var bA=this.m_bodyA;var bB=this.m_bodyB;var pA2=bA.getWorldPoint(this.m_localAnchorA);var pB2=bB.getWorldPoint(this.m_localAnchorB);var d2=Vec2.sub(pB2,pA2);var axis=bA.getWorldVector(this.m_localXAxisA);var translation2=Vec2.dot(d2,axis);return translation2};WheelJoint2.prototype.getJointSpeed=function(){var wA=this.m_bodyA.m_angularVelocity;var wB=this.m_bodyB.m_angularVelocity;return wB-wA};WheelJoint2.prototype.isMotorEnabled=function(){return this.m_enableMotor};WheelJoint2.prototype.enableMotor=function(flag){if(flag==this.m_enableMotor)return;this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_enableMotor=flag};WheelJoint2.prototype.setMotorSpeed=function(speed){if(speed==this.m_motorSpeed)return;this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_motorSpeed=speed};WheelJoint2.prototype.getMotorSpeed=function(){return this.m_motorSpeed};WheelJoint2.prototype.setMaxMotorTorque=function(torque){if(torque==this.m_maxMotorTorque)return;this.m_bodyA.setAwake(true);this.m_bodyB.setAwake(true);this.m_maxMotorTorque=torque};WheelJoint2.prototype.getMaxMotorTorque=function(){return this.m_maxMotorTorque};WheelJoint2.prototype.getMotorTorque=function(inv_dt){return inv_dt*this.m_motorImpulse};WheelJoint2.prototype.setSpringFrequencyHz=function(hz){this.m_frequencyHz=hz};WheelJoint2.prototype.getSpringFrequencyHz=function(){return this.m_frequencyHz};WheelJoint2.prototype.setSpringDampingRatio=function(ratio){this.m_dampingRatio=ratio};WheelJoint2.prototype.getSpringDampingRatio=function(){return this.m_dampingRatio};WheelJoint2.prototype.getAnchorA=function(){return this.m_bodyA.getWorldPoint(this.m_localAnchorA)};WheelJoint2.prototype.getAnchorB=function(){return this.m_bodyB.getWorldPoint(this.m_localAnchorB)};WheelJoint2.prototype.getReactionForce=function(inv_dt){return Vec2.combine(this.m_impulse,this.m_ay,this.m_springImpulse,this.m_ax).mul(inv_dt)};WheelJoint2.prototype.getReactionTorque=function(inv_dt){return inv_dt*this.m_motorImpulse};WheelJoint2.prototype.initVelocityConstraints=function(step){this.m_localCenterA=this.m_bodyA.m_sweep.localCenter;this.m_localCenterB=this.m_bodyB.m_sweep.localCenter;this.m_invMassA=this.m_bodyA.m_invMass;this.m_invMassB=this.m_bodyB.m_invMass;this.m_invIA=this.m_bodyA.m_invI;this.m_invIB=this.m_bodyB.m_invI;var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;var qA=Rot.neo(aA);var qB=Rot.neo(aB);var rA2=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));var rB2=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));var d2=Vec2.zero();d2.addCombine(1,cB2,1,rB2);d2.subCombine(1,cA2,1,rA2);{this.m_ay=Rot.mulVec2(qA,this.m_localYAxisA);this.m_sAy=Vec2.crossVec2Vec2(Vec2.add(d2,rA2),this.m_ay);this.m_sBy=Vec2.crossVec2Vec2(rB2,this.m_ay);this.m_mass=mA+mB+iA*this.m_sAy*this.m_sAy+iB*this.m_sBy*this.m_sBy;if(this.m_mass>0){this.m_mass=1/this.m_mass}}this.m_springMass=0;this.m_bias=0;this.m_gamma=0;if(this.m_frequencyHz>0){this.m_ax=Rot.mulVec2(qA,this.m_localXAxisA);this.m_sAx=Vec2.crossVec2Vec2(Vec2.add(d2,rA2),this.m_ax);this.m_sBx=Vec2.crossVec2Vec2(rB2,this.m_ax);var invMass=mA+mB+iA*this.m_sAx*this.m_sAx+iB*this.m_sBx*this.m_sBx;if(invMass>0){this.m_springMass=1/invMass;var C=Vec2.dot(d2,this.m_ax);var omega=2*math_PI*this.m_frequencyHz;var damp=2*this.m_springMass*this.m_dampingRatio*omega;var k=this.m_springMass*omega*omega;var h=step.dt;this.m_gamma=h*(damp+h*k);if(this.m_gamma>0){this.m_gamma=1/this.m_gamma}this.m_bias=C*h*k*this.m_gamma;this.m_springMass=invMass+this.m_gamma;if(this.m_springMass>0){this.m_springMass=1/this.m_springMass}}}else{this.m_springImpulse=0}if(this.m_enableMotor){this.m_motorMass=iA+iB;if(this.m_motorMass>0){this.m_motorMass=1/this.m_motorMass}}else{this.m_motorMass=0;this.m_motorImpulse=0}if(step.warmStarting){this.m_impulse*=step.dtRatio;this.m_springImpulse*=step.dtRatio;this.m_motorImpulse*=step.dtRatio;var P3=Vec2.combine(this.m_impulse,this.m_ay,this.m_springImpulse,this.m_ax);var LA=this.m_impulse*this.m_sAy+this.m_springImpulse*this.m_sAx+this.m_motorImpulse;var LB=this.m_impulse*this.m_sBy+this.m_springImpulse*this.m_sBx+this.m_motorImpulse;vA2.subMul(this.m_invMassA,P3);wA-=this.m_invIA*LA;vB2.addMul(this.m_invMassB,P3);wB+=this.m_invIB*LB}else{this.m_impulse=0;this.m_springImpulse=0;this.m_motorImpulse=0}this.m_bodyA.c_velocity.v.setVec2(vA2);this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v.setVec2(vB2);this.m_bodyB.c_velocity.w=wB};WheelJoint2.prototype.solveVelocityConstraints=function(step){var mA=this.m_invMassA;var mB=this.m_invMassB;var iA=this.m_invIA;var iB=this.m_invIB;var vA2=this.m_bodyA.c_velocity.v;var wA=this.m_bodyA.c_velocity.w;var vB2=this.m_bodyB.c_velocity.v;var wB=this.m_bodyB.c_velocity.w;{var Cdot=Vec2.dot(this.m_ax,vB2)-Vec2.dot(this.m_ax,vA2)+this.m_sBx*wB-this.m_sAx*wA;var impulse=-this.m_springMass*(Cdot+this.m_bias+this.m_gamma*this.m_springImpulse);this.m_springImpulse+=impulse;var P3=Vec2.mulNumVec2(impulse,this.m_ax);var LA=impulse*this.m_sAx;var LB=impulse*this.m_sBx;vA2.subMul(mA,P3);wA-=iA*LA;vB2.addMul(mB,P3);wB+=iB*LB}{var Cdot=wB-wA-this.m_motorSpeed;var impulse=-this.m_motorMass*Cdot;var oldImpulse=this.m_motorImpulse;var maxImpulse=step.dt*this.m_maxMotorTorque;this.m_motorImpulse=clamp(this.m_motorImpulse+impulse,-maxImpulse,maxImpulse);impulse=this.m_motorImpulse-oldImpulse;wA-=iA*impulse;wB+=iB*impulse}{var Cdot=Vec2.dot(this.m_ay,vB2)-Vec2.dot(this.m_ay,vA2)+this.m_sBy*wB-this.m_sAy*wA;var impulse=-this.m_mass*Cdot;this.m_impulse+=impulse;var P3=Vec2.mulNumVec2(impulse,this.m_ay);var LA=impulse*this.m_sAy;var LB=impulse*this.m_sBy;vA2.subMul(mA,P3);wA-=iA*LA;vB2.addMul(mB,P3);wB+=iB*LB}this.m_bodyA.c_velocity.v.setVec2(vA2);this.m_bodyA.c_velocity.w=wA;this.m_bodyB.c_velocity.v.setVec2(vB2);this.m_bodyB.c_velocity.w=wB};WheelJoint2.prototype.solvePositionConstraints=function(step){var cA2=this.m_bodyA.c_position.c;var aA=this.m_bodyA.c_position.a;var cB2=this.m_bodyB.c_position.c;var aB=this.m_bodyB.c_position.a;var qA=Rot.neo(aA);var qB=Rot.neo(aB);var rA2=Rot.mulVec2(qA,Vec2.sub(this.m_localAnchorA,this.m_localCenterA));var rB2=Rot.mulVec2(qB,Vec2.sub(this.m_localAnchorB,this.m_localCenterB));var d2=Vec2.zero();d2.addCombine(1,cB2,1,rB2);d2.subCombine(1,cA2,1,rA2);var ay=Rot.mulVec2(qA,this.m_localYAxisA);var sAy=Vec2.crossVec2Vec2(Vec2.add(d2,rA2),ay);var sBy=Vec2.crossVec2Vec2(rB2,ay);var C=Vec2.dot(d2,ay);var k=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_sAy*this.m_sAy+this.m_invIB*this.m_sBy*this.m_sBy;var impulse=k!=0?-C/k:0;var P3=Vec2.mulNumVec2(impulse,ay);var LA=impulse*sAy;var LB=impulse*sBy;cA2.subMul(this.m_invMassA,P3);aA-=this.m_invIA*LA;cB2.addMul(this.m_invMassB,P3);aB+=this.m_invIB*LB;this.m_bodyA.c_position.c.setVec2(cA2);this.m_bodyA.c_position.a=aA;this.m_bodyB.c_position.c.setVec2(cB2);this.m_bodyB.c_position.a=aB;return math_abs(C)<=SettingsInternal.linearSlop};WheelJoint2.TYPE="wheel-joint";return WheelJoint2}(Joint);var _a;var SID=0;var SERIALIZE_REF_TYPES={World:World,Body:Body,Joint:Joint,Fixture:Fixture,Shape:Shape};var DESERIALIZE_BY_REF_TYPE={Vec2:Vec2,Vec3:Vec3,World:World,Body:Body,Joint:Joint,Fixture:Fixture,Shape:Shape};var DESERIALIZE_BY_TYPE_FIELD=(_a={},_a[Body.STATIC]=Body,_a[Body.DYNAMIC]=Body,_a[Body.KINEMATIC]=Body,_a[ChainShape.TYPE]=ChainShape,_a[PolygonShape.TYPE]=PolygonShape,_a[EdgeShape.TYPE]=EdgeShape,_a[CircleShape.TYPE]=CircleShape,_a[DistanceJoint.TYPE]=DistanceJoint,_a[FrictionJoint.TYPE]=FrictionJoint,_a[GearJoint.TYPE]=GearJoint,_a[MotorJoint.TYPE]=MotorJoint,_a[MouseJoint.TYPE]=MouseJoint,_a[PrismaticJoint.TYPE]=PrismaticJoint,_a[PulleyJoint.TYPE]=PulleyJoint,_a[RevoluteJoint.TYPE]=RevoluteJoint,_a[RopeJoint.TYPE]=RopeJoint,_a[WeldJoint.TYPE]=WeldJoint,_a[WheelJoint.TYPE]=WheelJoint,_a);var DEFAULT_OPTIONS={rootClass:World,preSerialize:function(obj){return obj},postSerialize:function(data,obj){return data},preDeserialize:function(data){return data},postDeserialize:function(obj,data){return obj}};var Serializer=function(){function Serializer2(options2){var _this=this;this.toJson=function(root){var preSerialize=_this.options.preSerialize;var postSerialize=_this.options.postSerialize;var json=[];var refQueue=[root];var refMemoById={};function addToRefQueue(value,typeName){value.__sid=value.__sid||++SID;if(!refMemoById[value.__sid]){refQueue.push(value);var index=json.length+refQueue.length;var ref={refIndex:index,refType:typeName};refMemoById[value.__sid]=ref}return refMemoById[value.__sid]}function serializeWithHooks(obj2){obj2=preSerialize(obj2);var data=obj2._serialize();data=postSerialize(data,obj2);return data}function traverse(value,noRefType){if(noRefType===void 0){noRefType=false}if(typeof value!=="object"||value===null){return value}if(typeof value._serialize==="function"){if(!noRefType){for(var typeName in SERIALIZE_REF_TYPES){if(value instanceof SERIALIZE_REF_TYPES[typeName]){return addToRefQueue(value,typeName)}}}value=serializeWithHooks(value)}if(Array.isArray(value)){var newValue=[];for(var key=0;key<value.length;key++){newValue[key]=traverse(value[key])}value=newValue}else{var newValue={};for(var key in value){if(value.hasOwnProperty(key)){newValue[key]=traverse(value[key])}}value=newValue}return value}while(refQueue.length){var obj=refQueue.shift();var str=traverse(obj,true);json.push(str)}return json};this.fromJson=function(json){var preDeserialize=_this.options.preDeserialize;var postDeserialize=_this.options.postDeserialize;var rootClass=_this.options.rootClass;var deserializedRefMemoByIndex={};function deserializeWithHooks(classHint,data,context){if(!classHint||!classHint._deserialize){classHint=DESERIALIZE_BY_TYPE_FIELD[data.type]}var deserializer=classHint&&classHint._deserialize;if(!deserializer){return}data=preDeserialize(data);var classDeserializeFn=classHint._deserialize;var obj=classDeserializeFn(data,context,deserializeChild);obj=postDeserialize(obj,data);return obj}function deserializeChild(classHint,dataOrRef,context){var isRefObject=dataOrRef.refIndex&&dataOrRef.refType;if(!isRefObject){return deserializeWithHooks(classHint,dataOrRef,context)}var ref=dataOrRef;if(DESERIALIZE_BY_REF_TYPE[ref.refType]){classHint=DESERIALIZE_BY_REF_TYPE[ref.refType]}var refIndex=ref.refIndex;if(!deserializedRefMemoByIndex[refIndex]){var data=json[refIndex];var obj=deserializeWithHooks(classHint,data,context);deserializedRefMemoByIndex[refIndex]=obj}return deserializedRefMemoByIndex[refIndex]}var root=deserializeWithHooks(rootClass,json[0],null);return root};this.options=__assign(__assign({},DEFAULT_OPTIONS),options2)}return Serializer2}();var worldSerializer=new Serializer({rootClass:World});Serializer.fromJson=worldSerializer.fromJson;Serializer.toJson=worldSerializer.toJson;var Testbed=function(){function Testbed2(){}Testbed2.mount=function(options2){throw new Error("Not implemented")};Testbed2.start=function(world){var testbed2=Testbed2.mount();testbed2.start(world);return testbed2};return Testbed2}();function testbed(a2,b2){var callback;var options2;if(typeof a2==="function"){callback=a2;options2=b2}else if(typeof b2==="function"){callback=b2;options2=a2}else{options2=a2!==null&&a2!==void 0?a2:b2}var testbed2=Testbed.mount(options2);if(callback){var world=callback(testbed2)||testbed2.world;testbed2.start(world)}else{return testbed2}}var BoxShape=function(_super){__extends(BoxShape2,_super);function BoxShape2(halfWidth,halfHeight,center2,angle){var _this=this;if(!(_this instanceof BoxShape2)){return new BoxShape2(halfWidth,halfHeight,center2,angle)}_this=_super.call(this)||this;_this._setAsBox(halfWidth,halfHeight,center2,angle);return _this}BoxShape2.TYPE="polygon";return BoxShape2}(PolygonShape);Contact.addType(CircleShape.TYPE,CircleShape.TYPE,CircleCircleContact);function CircleCircleContact(manifold,xfA2,fixtureA,indexA,xfB2,fixtureB,indexB){CollideCircles(manifold,fixtureA.getShape(),xfA2,fixtureB.getShape(),xfB2)}var pA=vec2(0,0);var pB=vec2(0,0);var CollideCircles=function(manifold,circleA,xfA2,circleB,xfB2){manifold.pointCount=0;transformVec2(pA,xfA2,circleA.m_p);transformVec2(pB,xfB2,circleB.m_p);var distSqr=distSqrVec2(pB,pA);var rA2=circleA.m_radius;var rB2=circleB.m_radius;var radius=rA2+rB2;if(distSqr>radius*radius){return}manifold.type=exports2.ManifoldType.e_circles;copyVec2(manifold.localPoint,circleA.m_p);zeroVec2(manifold.localNormal);manifold.pointCount=1;copyVec2(manifold.points[0].localPoint,circleB.m_p);manifold.points[0].id.setFeatures(0,exports2.ContactFeatureType.e_vertex,0,exports2.ContactFeatureType.e_vertex)};Contact.addType(EdgeShape.TYPE,CircleShape.TYPE,EdgeCircleContact);Contact.addType(ChainShape.TYPE,CircleShape.TYPE,ChainCircleContact);function EdgeCircleContact(manifold,xfA2,fixtureA,indexA,xfB2,fixtureB,indexB){var shapeA=fixtureA.getShape();var shapeB=fixtureB.getShape();CollideEdgeCircle(manifold,shapeA,xfA2,shapeB,xfB2)}function ChainCircleContact(manifold,xfA2,fixtureA,indexA,xfB2,fixtureB,indexB){var chain=fixtureA.getShape();var edge=new EdgeShape;chain.getChildEdge(edge,indexA);var shapeA=edge;var shapeB=fixtureB.getShape();CollideEdgeCircle(manifold,shapeA,xfA2,shapeB,xfB2)}var e=vec2(0,0);var e1=vec2(0,0);var e2=vec2(0,0);var Q=vec2(0,0);var P=vec2(0,0);var n$2=vec2(0,0);var CollideEdgeCircle=function(manifold,edgeA,xfA2,circleB,xfB2){manifold.pointCount=0;retransformVec2(Q,xfB2,xfA2,circleB.m_p);var A=edgeA.m_vertex1;var B=edgeA.m_vertex2;subVec2(e,B,A);var u=dotVec2(e,B)-dotVec2(e,Q);var v3=dotVec2(e,Q)-dotVec2(e,A);var radius=edgeA.m_radius+circleB.m_radius;if(v3<=0){copyVec2(P,A);var dd_1=distSqrVec2(Q,A);if(dd_1>radius*radius){return}if(edgeA.m_hasVertex0){var A1=edgeA.m_vertex0;var B1=A;subVec2(e1,B1,A1);var u1=dotVec2(e1,B1)-dotVec2(e1,Q);if(u1>0){return}}manifold.type=exports2.ManifoldType.e_circles;zeroVec2(manifold.localNormal);copyVec2(manifold.localPoint,P);manifold.pointCount=1;copyVec2(manifold.points[0].localPoint,circleB.m_p);manifold.points[0].id.setFeatures(0,exports2.ContactFeatureType.e_vertex,0,exports2.ContactFeatureType.e_vertex);return}if(u<=0){copyVec2(P,B);var dd_2=distSqrVec2(Q,P);if(dd_2>radius*radius){return}if(edgeA.m_hasVertex3){var B2=edgeA.m_vertex3;var A2=B;subVec2(e2,B2,A2);var v22=dotVec2(e2,Q)-dotVec2(e2,A2);if(v22>0){return}}manifold.type=exports2.ManifoldType.e_circles;zeroVec2(manifold.localNormal);copyVec2(manifold.localPoint,P);manifold.pointCount=1;copyVec2(manifold.points[0].localPoint,circleB.m_p);manifold.points[0].id.setFeatures(1,exports2.ContactFeatureType.e_vertex,0,exports2.ContactFeatureType.e_vertex);return}var den=lengthSqrVec2(e);combine2Vec2(P,u/den,A,v3/den,B);var dd=distSqrVec2(Q,P);if(dd>radius*radius){return}crossNumVec2(n$2,1,e);if(dotVec2(n$2,Q)-dotVec2(n$2,A)<0){negVec2(n$2)}normalizeVec2(n$2);manifold.type=exports2.ManifoldType.e_faceA;copyVec2(manifold.localNormal,n$2);copyVec2(manifold.localPoint,A);manifold.pointCount=1;copyVec2(manifold.points[0].localPoint,circleB.m_p);manifold.points[0].id.setFeatures(0,exports2.ContactFeatureType.e_face,0,exports2.ContactFeatureType.e_vertex)};var incidentEdge=[new ClipVertex,new ClipVertex];var clipPoints1$1=[new ClipVertex,new ClipVertex];var clipPoints2$1=[new ClipVertex,new ClipVertex];var clipSegmentToLineNormal=vec2(0,0);var v1=vec2(0,0);var n$1=vec2(0,0);var xf$1=transform(0,0,0);var v11=vec2(0,0);var v12=vec2(0,0);var localTangent=vec2(0,0);var localNormal=vec2(0,0);var planePoint=vec2(0,0);var tangent=vec2(0,0);var normal$1=vec2(0,0);var normal1$1=vec2(0,0);Contact.addType(PolygonShape.TYPE,PolygonShape.TYPE,PolygonContact);function PolygonContact(manifold,xfA2,fixtureA,indexA,xfB2,fixtureB,indexB){CollidePolygons(manifold,fixtureA.getShape(),xfA2,fixtureB.getShape(),xfB2)}function findMaxSeparation(poly1,xf1,poly2,xf2,output2){var count1=poly1.m_count;var count2=poly2.m_count;var n1s=poly1.m_normals;var v1s=poly1.m_vertices;var v2s=poly2.m_vertices;detransformTransform(xf$1,xf2,xf1);var bestIndex=0;var maxSeparation2=-Infinity;for(var i=0;i<count1;++i){rotVec2(n$1,xf$1.q,n1s[i]);transformVec2(v1,xf$1,v1s[i]);var si=Infinity;for(var j=0;j<count2;++j){var sij=dotVec2(n$1,v2s[j])-dotVec2(n$1,v1);if(sij<si){si=sij}}if(si>maxSeparation2){maxSeparation2=si;bestIndex=i}}output2.maxSeparation=maxSeparation2;output2.bestIndex=bestIndex}function findIncidentEdge(clipVertex,poly1,xf1,edge12,poly2,xf2){var normals1=poly1.m_normals;var count2=poly2.m_count;var vertices2=poly2.m_vertices;var normals2=poly2.m_normals;rerotVec2(normal1$1,xf2.q,xf1.q,normals1[edge12]);var index=0;var minDot=Infinity;for(var i=0;i<count2;++i){var dot=dotVec2(normal1$1,normals2[i]);if(dot<minDot){minDot=dot;index=i}}var i1=index;var i2=i1+1<count2?i1+1:0;transformVec2(clipVertex[0].v,xf2,vertices2[i1]);clipVertex[0].id.setFeatures(edge12,exports2.ContactFeatureType.e_face,i1,exports2.ContactFeatureType.e_vertex);transformVec2(clipVertex[1].v,xf2,vertices2[i2]);clipVertex[1].id.setFeatures(edge12,exports2.ContactFeatureType.e_face,i2,exports2.ContactFeatureType.e_vertex)}var maxSeparation={maxSeparation:0,bestIndex:0};var CollidePolygons=function(manifold,polyA,xfA2,polyB,xfB2){manifold.pointCount=0;var totalRadius=polyA.m_radius+polyB.m_radius;findMaxSeparation(polyA,xfA2,polyB,xfB2,maxSeparation);var edgeA=maxSeparation.bestIndex;var separationA=maxSeparation.maxSeparation;if(separationA>totalRadius)return;findMaxSeparation(polyB,xfB2,polyA,xfA2,maxSeparation);var edgeB=maxSeparation.bestIndex;var separationB=maxSeparation.maxSeparation;if(separationB>totalRadius)return;var poly1;var poly2;var xf1;var xf2;var edge12;var flip;var k_tol=.1*SettingsInternal.linearSlop;if(separationB>separationA+k_tol){poly1=polyB;poly2=polyA;xf1=xfB2;xf2=xfA2;edge12=edgeB;manifold.type=exports2.ManifoldType.e_faceB;flip=true}else{poly1=polyA;poly2=polyB;xf1=xfA2;xf2=xfB2;edge12=edgeA;manifold.type=exports2.ManifoldType.e_faceA;flip=false}incidentEdge[0].recycle();incidentEdge[1].recycle();findIncidentEdge(incidentEdge,poly1,xf1,edge12,poly2,xf2);var count1=poly1.m_count;var vertices1=poly1.m_vertices;var iv1=edge12;var iv2=edge12+1<count1?edge12+1:0;copyVec2(v11,vertices1[iv1]);copyVec2(v12,vertices1[iv2]);subVec2(localTangent,v12,v11);normalizeVec2(localTangent);crossVec2Num(localNormal,localTangent,1);combine2Vec2(planePoint,.5,v11,.5,v12);rotVec2(tangent,xf1.q,localTangent);crossVec2Num(normal$1,tangent,1);transformVec2(v11,xf1,v11);transformVec2(v12,xf1,v12);var frontOffset=dotVec2(normal$1,v11);var sideOffset1=-dotVec2(tangent,v11)+totalRadius;var sideOffset2=dotVec2(tangent,v12)+totalRadius;clipPoints1$1[0].recycle();clipPoints1$1[1].recycle();clipPoints2$1[0].recycle();clipPoints2$1[1].recycle();setVec2(clipSegmentToLineNormal,-tangent.x,-tangent.y);var np1=clipSegmentToLine(clipPoints1$1,incidentEdge,clipSegmentToLineNormal,sideOffset1,iv1);if(np1<2){return}setVec2(clipSegmentToLineNormal,tangent.x,tangent.y);var np2=clipSegmentToLine(clipPoints2$1,clipPoints1$1,clipSegmentToLineNormal,sideOffset2,iv2);if(np2<2){return}copyVec2(manifold.localNormal,localNormal);copyVec2(manifold.localPoint,planePoint);var pointCount=0;for(var i=0;i<clipPoints2$1.length;++i){var separation=dotVec2(normal$1,clipPoints2$1[i].v)-frontOffset;if(separation<=totalRadius){var cp=manifold.points[pointCount];detransformVec2(cp.localPoint,xf2,clipPoints2$1[i].v);cp.id.set(clipPoints2$1[i].id);if(flip){cp.id.swapFeatures()}++pointCount}}manifold.pointCount=pointCount};Contact.addType(PolygonShape.TYPE,CircleShape.TYPE,PolygonCircleContact);function PolygonCircleContact(manifold,xfA2,fixtureA,indexA,xfB2,fixtureB,indexB){CollidePolygonCircle(manifold,fixtureA.getShape(),xfA2,fixtureB.getShape(),xfB2)}var cLocal=vec2(0,0);var faceCenter=vec2(0,0);var CollidePolygonCircle=function(manifold,polygonA,xfA2,circleB,xfB2){manifold.pointCount=0;retransformVec2(cLocal,xfB2,xfA2,circleB.m_p);var normalIndex=0;var separation=-Infinity;var radius=polygonA.m_radius+circleB.m_radius;var vertexCount=polygonA.m_count;var vertices=polygonA.m_vertices;var normals=polygonA.m_normals;for(var i=0;i<vertexCount;++i){var s2=dotVec2(normals[i],cLocal)-dotVec2(normals[i],vertices[i]);if(s2>radius){return}if(s2>separation){separation=s2;normalIndex=i}}var vertIndex1=normalIndex;var vertIndex2=vertIndex1+1<vertexCount?vertIndex1+1:0;var v13=vertices[vertIndex1];var v22=vertices[vertIndex2];if(separation<EPSILON){manifold.pointCount=1;manifold.type=exports2.ManifoldType.e_faceA;copyVec2(manifold.localNormal,normals[normalIndex]);combine2Vec2(manifold.localPoint,.5,v13,.5,v22);copyVec2(manifold.points[0].localPoint,circleB.m_p);manifold.points[0].id.setFeatures(0,exports2.ContactFeatureType.e_vertex,0,exports2.ContactFeatureType.e_vertex);return}var u1=dotVec2(cLocal,v22)-dotVec2(cLocal,v13)-dotVec2(v13,v22)+dotVec2(v13,v13);var u2=dotVec2(cLocal,v13)-dotVec2(cLocal,v22)-dotVec2(v22,v13)+dotVec2(v22,v22);if(u1<=0){if(distSqrVec2(cLocal,v13)>radius*radius){return}manifold.pointCount=1;manifold.type=exports2.ManifoldType.e_faceA;subVec2(manifold.localNormal,cLocal,v13);normalizeVec2(manifold.localNormal);copyVec2(manifold.localPoint,v13);copyVec2(manifold.points[0].localPoint,circleB.m_p);manifold.points[0].id.setFeatures(0,exports2.ContactFeatureType.e_vertex,0,exports2.ContactFeatureType.e_vertex)}else if(u2<=0){if(distSqrVec2(cLocal,v22)>radius*radius){return}manifold.pointCount=1;manifold.type=exports2.ManifoldType.e_faceA;subVec2(manifold.localNormal,cLocal,v22);normalizeVec2(manifold.localNormal);copyVec2(manifold.localPoint,v22);copyVec2(manifold.points[0].localPoint,circleB.m_p);manifold.points[0].id.setFeatures(0,exports2.ContactFeatureType.e_vertex,0,exports2.ContactFeatureType.e_vertex)}else{combine2Vec2(faceCenter,.5,v13,.5,v22);var separation_1=dotVec2(cLocal,normals[vertIndex1])-dotVec2(faceCenter,normals[vertIndex1]);if(separation_1>radius){return}manifold.pointCount=1;manifold.type=exports2.ManifoldType.e_faceA;copyVec2(manifold.localNormal,normals[vertIndex1]);copyVec2(manifold.localPoint,faceCenter);copyVec2(manifold.points[0].localPoint,circleB.m_p);manifold.points[0].id.setFeatures(0,exports2.ContactFeatureType.e_vertex,0,exports2.ContactFeatureType.e_vertex)}};var math_min=Math.min;Contact.addType(EdgeShape.TYPE,PolygonShape.TYPE,EdgePolygonContact);Contact.addType(ChainShape.TYPE,PolygonShape.TYPE,ChainPolygonContact);function EdgePolygonContact(manifold,xfA2,fA,indexA,xfB2,fB,indexB){CollideEdgePolygon(manifold,fA.getShape(),xfA2,fB.getShape(),xfB2)}var edge_reuse=new EdgeShape;function ChainPolygonContact(manifold,xfA2,fA,indexA,xfB2,fB,indexB){var chain=fA.getShape();chain.getChildEdge(edge_reuse,indexA);CollideEdgePolygon(manifold,edge_reuse,xfA2,fB.getShape(),xfB2)}var EPAxisType;(function(EPAxisType2){EPAxisType2[EPAxisType2["e_unknown"]=-1]="e_unknown";EPAxisType2[EPAxisType2["e_edgeA"]=1]="e_edgeA";EPAxisType2[EPAxisType2["e_edgeB"]=2]="e_edgeB"})(EPAxisType||(EPAxisType={}));var VertexType;(function(VertexType2){VertexType2[VertexType2["e_isolated"]=0]="e_isolated";VertexType2[VertexType2["e_concave"]=1]="e_concave";VertexType2[VertexType2["e_convex"]=2]="e_convex"})(VertexType||(VertexType={}));var EPAxis=function(){function EPAxis2(){}return EPAxis2}();var TempPolygon=function(){function TempPolygon2(){this.vertices=[];this.normals=[];this.count=0;for(var i=0;i<SettingsInternal.maxPolygonVertices;i++){this.vertices.push(vec2(0,0));this.normals.push(vec2(0,0))}}return TempPolygon2}();var ReferenceFace=function(){function ReferenceFace2(){this.v1=vec2(0,0);this.v2=vec2(0,0);this.normal=vec2(0,0);this.sideNormal1=vec2(0,0);this.sideNormal2=vec2(0,0)}ReferenceFace2.prototype.recycle=function(){zeroVec2(this.v1);zeroVec2(this.v2);zeroVec2(this.normal);zeroVec2(this.sideNormal1);zeroVec2(this.sideNormal2)};return ReferenceFace2}();var clipPoints1=[new ClipVertex,new ClipVertex];var clipPoints2=[new ClipVertex,new ClipVertex];var ie=[new ClipVertex,new ClipVertex];var edgeAxis=new EPAxis;var polygonAxis=new EPAxis;var polygonBA=new TempPolygon;var rf=new ReferenceFace;var centroidB=vec2(0,0);var edge0=vec2(0,0);var edge1=vec2(0,0);var edge2=vec2(0,0);var xf=transform(0,0,0);var normal=vec2(0,0);var normal0=vec2(0,0);var normal1=vec2(0,0);var normal2=vec2(0,0);var lowerLimit=vec2(0,0);var upperLimit=vec2(0,0);var perp=vec2(0,0);var n=vec2(0,0);var CollideEdgePolygon=function(manifold,edgeA,xfA2,polygonB,xfB2){detransformTransform(xf,xfA2,xfB2);transformVec2(centroidB,xf,polygonB.m_centroid);var v0=edgeA.m_vertex0;var v13=edgeA.m_vertex1;var v22=edgeA.m_vertex2;var v3=edgeA.m_vertex3;var hasVertex0=edgeA.m_hasVertex0;var hasVertex3=edgeA.m_hasVertex3;subVec2(edge1,v22,v13);normalizeVec2(edge1);setVec2(normal1,edge1.y,-edge1.x);var offset1=dotVec2(normal1,centroidB)-dotVec2(normal1,v13);var offset0=0;var offset2=0;var convex1=false;var convex2=false;zeroVec2(normal0);zeroVec2(normal2);if(hasVertex0){subVec2(edge0,v13,v0);normalizeVec2(edge0);setVec2(normal0,edge0.y,-edge0.x);convex1=crossVec2Vec2(edge0,edge1)>=0;offset0=Vec2.dot(normal0,centroidB)-Vec2.dot(normal0,v0)}if(hasVertex3){subVec2(edge2,v3,v22);normalizeVec2(edge2);setVec2(normal2,edge2.y,-edge2.x);convex2=Vec2.crossVec2Vec2(edge1,edge2)>0;offset2=Vec2.dot(normal2,centroidB)-Vec2.dot(normal2,v22)}var front;zeroVec2(normal);zeroVec2(lowerLimit);zeroVec2(upperLimit);if(hasVertex0&&hasVertex3){if(convex1&&convex2){front=offset0>=0||offset1>=0||offset2>=0;if(front){copyVec2(normal,normal1);copyVec2(lowerLimit,normal0);copyVec2(upperLimit,normal2)}else{scaleVec2(normal,-1,normal1);scaleVec2(lowerLimit,-1,normal1);scaleVec2(upperLimit,-1,normal1)}}else if(convex1){front=offset0>=0||offset1>=0&&offset2>=0;if(front){copyVec2(normal,normal1);copyVec2(lowerLimit,normal0);copyVec2(upperLimit,normal1)}else{scaleVec2(normal,-1,normal1);scaleVec2(lowerLimit,-1,normal2);scaleVec2(upperLimit,-1,normal1)}}else if(convex2){front=offset2>=0||offset0>=0&&offset1>=0;if(front){copyVec2(normal,normal1);copyVec2(lowerLimit,normal1);copyVec2(upperLimit,normal2)}else{scaleVec2(normal,-1,normal1);scaleVec2(lowerLimit,-1,normal1);scaleVec2(upperLimit,-1,normal0)}}else{front=offset0>=0&&offset1>=0&&offset2>=0;if(front){copyVec2(normal,normal1);copyVec2(lowerLimit,normal1);copyVec2(upperLimit,normal1)}else{scaleVec2(normal,-1,normal1);scaleVec2(lowerLimit,-1,normal2);scaleVec2(upperLimit,-1,normal0)}}}else if(hasVertex0){if(convex1){front=offset0>=0||offset1>=0;if(front){copyVec2(normal,normal1);copyVec2(lowerLimit,normal0);scaleVec2(upperLimit,-1,normal1)}else{scaleVec2(normal,-1,normal1);copyVec2(lowerLimit,normal1);scaleVec2(upperLimit,-1,normal1)}}else{front=offset0>=0&&offset1>=0;if(front){copyVec2(normal,normal1);copyVec2(lowerLimit,normal1);scaleVec2(upperLimit,-1,normal1)}else{scaleVec2(normal,-1,normal1);copyVec2(lowerLimit,normal1);scaleVec2(upperLimit,-1,normal0)}}}else if(hasVertex3){if(convex2){front=offset1>=0||offset2>=0;if(front){copyVec2(normal,normal1);scaleVec2(lowerLimit,-1,normal1);copyVec2(upperLimit,normal2)}else{scaleVec2(normal,-1,normal1);scaleVec2(lowerLimit,-1,normal1);copyVec2(upperLimit,normal1)}}else{front=offset1>=0&&offset2>=0;if(front){copyVec2(normal,normal1);scaleVec2(lowerLimit,-1,normal1);copyVec2(upperLimit,normal1)}else{scaleVec2(normal,-1,normal1);scaleVec2(lowerLimit,-1,normal2);copyVec2(upperLimit,normal1)}}}else{front=offset1>=0;if(front){copyVec2(normal,normal1);scaleVec2(lowerLimit,-1,normal1);scaleVec2(upperLimit,-1,normal1)}else{scaleVec2(normal,-1,normal1);copyVec2(lowerLimit,normal1);copyVec2(upperLimit,normal1)}}polygonBA.count=polygonB.m_count;for(var i=0;i<polygonB.m_count;++i){transformVec2(polygonBA.vertices[i],xf,polygonB.m_vertices[i]);rotVec2(polygonBA.normals[i],xf.q,polygonB.m_normals[i])}var radius=polygonB.m_radius+edgeA.m_radius;manifold.pointCount=0;{edgeAxis.type=EPAxisType.e_edgeA;edgeAxis.index=front?0:1;edgeAxis.separation=Infinity;for(var i=0;i<polygonBA.count;++i){var v4=polygonBA.vertices[i];var s2=dotVec2(normal,v4)-dotVec2(normal,v13);if(s2<edgeAxis.separation){edgeAxis.separation=s2}}}if(edgeAxis.type==EPAxisType.e_unknown){return}if(edgeAxis.separation>radius){return}{polygonAxis.type=EPAxisType.e_unknown;polygonAxis.index=-1;polygonAxis.separation=-Infinity;setVec2(perp,-normal.y,normal.x);for(var i=0;i<polygonBA.count;++i){scaleVec2(n,-1,polygonBA.normals[i]);var s1=dotVec2(n,polygonBA.vertices[i])-dotVec2(n,v13);var s22=dotVec2(n,polygonBA.vertices[i])-dotVec2(n,v22);var s2=math_min(s1,s22);if(s2>radius){polygonAxis.type=EPAxisType.e_edgeB;polygonAxis.index=i;polygonAxis.separation=s2;break}if(dotVec2(n,perp)>=0){if(dotVec2(n,normal)-dotVec2(upperLimit,normal)<-SettingsInternal.angularSlop){continue}}else{if(dotVec2(n,normal)-dotVec2(lowerLimit,normal)<-SettingsInternal.angularSlop){continue}}if(s2>polygonAxis.separation){polygonAxis.type=EPAxisType.e_edgeB;polygonAxis.index=i;polygonAxis.separation=s2}}}if(polygonAxis.type!=EPAxisType.e_unknown&&polygonAxis.separation>radius){return}var k_relativeTol=.98;var k_absoluteTol=.001;var primaryAxis;if(polygonAxis.type==EPAxisType.e_unknown){primaryAxis=edgeAxis}else if(polygonAxis.separation>k_relativeTol*edgeAxis.separation+k_absoluteTol){primaryAxis=polygonAxis}else{primaryAxis=edgeAxis}ie[0].recycle();ie[1].recycle();if(primaryAxis.type==EPAxisType.e_edgeA){manifold.type=exports2.ManifoldType.e_faceA;var bestIndex=0;var bestValue=dotVec2(normal,polygonBA.normals[0]);for(var i=1;i<polygonBA.count;++i){var value=dotVec2(normal,polygonBA.normals[i]);if(value<bestValue){bestValue=value;bestIndex=i}}var i1=bestIndex;var i2=i1+1<polygonBA.count?i1+1:0;copyVec2(ie[0].v,polygonBA.vertices[i1]);ie[0].id.setFeatures(0,exports2.ContactFeatureType.e_face,i1,exports2.ContactFeatureType.e_vertex);copyVec2(ie[1].v,polygonBA.vertices[i2]);ie[1].id.setFeatures(0,exports2.ContactFeatureType.e_face,i2,exports2.ContactFeatureType.e_vertex);if(front){rf.i1=0;rf.i2=1;copyVec2(rf.v1,v13);copyVec2(rf.v2,v22);copyVec2(rf.normal,normal1)}else{rf.i1=1;rf.i2=0;copyVec2(rf.v1,v22);copyVec2(rf.v2,v13);scaleVec2(rf.normal,-1,normal1)}}else{manifold.type=exports2.ManifoldType.e_faceB;copyVec2(ie[0].v,v13);ie[0].id.setFeatures(0,exports2.ContactFeatureType.e_vertex,primaryAxis.index,exports2.ContactFeatureType.e_face);copyVec2(ie[1].v,v22);ie[1].id.setFeatures(0,exports2.ContactFeatureType.e_vertex,primaryAxis.index,exports2.ContactFeatureType.e_face);rf.i1=primaryAxis.index;rf.i2=rf.i1+1<polygonBA.count?rf.i1+1:0;copyVec2(rf.v1,polygonBA.vertices[rf.i1]);copyVec2(rf.v2,polygonBA.vertices[rf.i2]);copyVec2(rf.normal,polygonBA.normals[rf.i1])}setVec2(rf.sideNormal1,rf.normal.y,-rf.normal.x);setVec2(rf.sideNormal2,-rf.sideNormal1.x,-rf.sideNormal1.y);rf.sideOffset1=dotVec2(rf.sideNormal1,rf.v1);rf.sideOffset2=dotVec2(rf.sideNormal2,rf.v2);clipPoints1[0].recycle();clipPoints1[1].recycle();clipPoints2[0].recycle();clipPoints2[1].recycle();var np1=clipSegmentToLine(clipPoints1,ie,rf.sideNormal1,rf.sideOffset1,rf.i1);if(np1<SettingsInternal.maxManifoldPoints){return}var np2=clipSegmentToLine(clipPoints2,clipPoints1,rf.sideNormal2,rf.sideOffset2,rf.i2);if(np2<SettingsInternal.maxManifoldPoints){return}if(primaryAxis.type==EPAxisType.e_edgeA){copyVec2(manifold.localNormal,rf.normal);copyVec2(manifold.localPoint,rf.v1)}else{copyVec2(manifold.localNormal,polygonB.m_normals[rf.i1]);copyVec2(manifold.localPoint,polygonB.m_vertices[rf.i1])}var pointCount=0;for(var i=0;i<SettingsInternal.maxManifoldPoints;++i){var separation=dotVec2(rf.normal,clipPoints2[i].v)-dotVec2(rf.normal,rf.v1);if(separation<=radius){var cp=manifold.points[pointCount];if(primaryAxis.type==EPAxisType.e_edgeA){detransformVec2(cp.localPoint,xf,clipPoints2[i].v);cp.id.set(clipPoints2[i].id)}else{copyVec2(cp.localPoint,clipPoints2[i].v);cp.id.set(clipPoints2[i].id);cp.id.swapFeatures()}++pointCount}}manifold.pointCount=pointCount};var internal={CollidePolygons:CollidePolygons,Settings:Settings,Sweep:Sweep,Manifold:Manifold,Distance:Distance,TimeOfImpact:TimeOfImpact,DynamicTree:DynamicTree,stats:stats};var DataDriver=function(){function DataDriver2(key,listener){this._refMap={};this._map={};this._xmap={};this._data=[];this._entered=[];this._exited=[];this._key=key;this._listener=listener}DataDriver2.prototype.update=function(data){if(!Array.isArray(data))throw"Invalid data: "+data;this._entered.length=0;this._exited.length=0;this._data.length=data.length;for(var i=0;i<data.length;i++){if(typeof data[i]!=="object"||data[i]===null)continue;var d2=data[i];var id=this._key(d2);if(!this._map[id]){this._entered.push(d2)}else{delete this._map[id]}this._data[i]=d2;this._xmap[id]=d2}for(var id in this._map){this._exited.push(this._map[id]);delete this._map[id]}var temp3=this._map;this._map=this._xmap;this._xmap=temp3;for(var i=0;i<this._exited.length;i++){var d2=this._exited[i];var key=this._key(d2);var ref=this._refMap[key];this._listener.exit(d2,ref);delete this._refMap[key]}for(var i=0;i<this._entered.length;i++){var d2=this._entered[i];var key=this._key(d2);var ref=this._listener.enter(d2);if(ref){this._refMap[key]=ref}}for(var i=0;i<this._data.length;i++){if(typeof data[i]!=="object"||data[i]===null)continue;var d2=this._data[i];var key=this._key(d2);var ref=this._refMap[key];this._listener.update(d2,ref)}this._entered.length=0;this._exited.length=0;this._data.length=0};DataDriver2.prototype.ref=function(d2){return this._refMap[this._key(d2)]};return DataDriver2}();const planck=Object.freeze(Object.defineProperty({__proto__:null,AABB:AABB,Body:Body,Box:BoxShape,BoxShape:BoxShape,BroadPhase:BroadPhase,Chain:ChainShape,ChainShape:ChainShape,Circle:CircleShape,CircleShape:CircleShape,ClipVertex:ClipVertex,CollideCircles:CollideCircles,CollideEdgeCircle:CollideEdgeCircle,CollideEdgePolygon:CollideEdgePolygon,CollidePolygonCircle:CollidePolygonCircle,CollidePolygons:CollidePolygons,Contact:Contact,ContactEdge:ContactEdge,get ContactFeatureType(){return exports2.ContactFeatureType},ContactID:ContactID,ContactImpulse:ContactImpulse,DataDriver:DataDriver,Distance:Distance,DistanceInput:DistanceInput,DistanceJoint:DistanceJoint,DistanceOutput:DistanceOutput,DistanceProxy:DistanceProxy,DynamicTree:DynamicTree,Edge:EdgeShape,EdgeShape:EdgeShape,Fixture:Fixture,FixtureProxy:FixtureProxy,FrictionJoint:FrictionJoint,GearJoint:GearJoint,Joint:Joint,JointEdge:JointEdge,Manifold:Manifold,ManifoldPoint:ManifoldPoint,get ManifoldType(){return exports2.ManifoldType},Mat22:Mat22,Mat33:Mat33,Math:math,MotorJoint:MotorJoint,MouseJoint:MouseJoint,get PointState(){return exports2.PointState},Polygon:PolygonShape,PolygonShape:PolygonShape,PrismaticJoint:PrismaticJoint,PulleyJoint:PulleyJoint,RevoluteJoint:RevoluteJoint,RopeJoint:RopeJoint,Rot:Rot,Serializer:Serializer,Settings:Settings,SettingsInternal:SettingsInternal,Shape:Shape,ShapeCast:ShapeCast,ShapeCastInput:ShapeCastInput,ShapeCastOutput:ShapeCastOutput,SimplexCache:SimplexCache,Solver:Solver,Sweep:Sweep,TOIInput:TOIInput,TOIOutput:TOIOutput,get TOIOutputState(){return exports2.TOIOutputState},Testbed:Testbed,TimeOfImpact:TimeOfImpact,TimeStep:TimeStep,Transform:Transform,TreeNode:TreeNode,Vec2:Vec2,Vec3:Vec3,VelocityConstraintPoint:VelocityConstraintPoint,WeldJoint:WeldJoint,WheelJoint:WheelJoint,World:World,WorldManifold:WorldManifold,clipSegmentToLine:clipSegmentToLine,getPointStates:getPointStates,internal:internal,mixFriction:mixFriction,mixRestitution:mixRestitution,stats:stats,testOverlap:testOverlap,testbed:testbed},Symbol.toStringTag,{value:"Module"}));exports2.AABB=AABB;exports2.Body=Body;exports2.Box=BoxShape;exports2.BoxShape=BoxShape;exports2.BroadPhase=BroadPhase;exports2.Chain=ChainShape;exports2.ChainShape=ChainShape;exports2.Circle=CircleShape;exports2.CircleShape=CircleShape;exports2.ClipVertex=ClipVertex;exports2.CollideCircles=CollideCircles;exports2.CollideEdgeCircle=CollideEdgeCircle;exports2.CollideEdgePolygon=CollideEdgePolygon;exports2.CollidePolygonCircle=CollidePolygonCircle;exports2.CollidePolygons=CollidePolygons;exports2.Contact=Contact;exports2.ContactEdge=ContactEdge;exports2.ContactID=ContactID;exports2.ContactImpulse=ContactImpulse;exports2.DataDriver=DataDriver;exports2.Distance=Distance;exports2.DistanceInput=DistanceInput;exports2.DistanceJoint=DistanceJoint;exports2.DistanceOutput=DistanceOutput;exports2.DistanceProxy=DistanceProxy;exports2.DynamicTree=DynamicTree;exports2.Edge=EdgeShape;exports2.EdgeShape=EdgeShape;exports2.Fixture=Fixture;exports2.FixtureProxy=FixtureProxy;exports2.FrictionJoint=FrictionJoint;exports2.GearJoint=GearJoint;exports2.Joint=Joint;exports2.JointEdge=JointEdge;exports2.Manifold=Manifold;exports2.ManifoldPoint=ManifoldPoint;exports2.Mat22=Mat22;exports2.Mat33=Mat33;exports2.Math=math;exports2.MotorJoint=MotorJoint;exports2.MouseJoint=MouseJoint;exports2.Polygon=PolygonShape;exports2.PolygonShape=PolygonShape;exports2.PrismaticJoint=PrismaticJoint;exports2.PulleyJoint=PulleyJoint;exports2.RevoluteJoint=RevoluteJoint;exports2.RopeJoint=RopeJoint;exports2.Rot=Rot;exports2.Serializer=Serializer;exports2.Settings=Settings;exports2.SettingsInternal=SettingsInternal;exports2.Shape=Shape;exports2.ShapeCast=ShapeCast;exports2.ShapeCastInput=ShapeCastInput;exports2.ShapeCastOutput=ShapeCastOutput;exports2.SimplexCache=SimplexCache;exports2.Solver=Solver;exports2.Sweep=Sweep;exports2.TOIInput=TOIInput;exports2.TOIOutput=TOIOutput;exports2.Testbed=Testbed;exports2.TimeOfImpact=TimeOfImpact;exports2.TimeStep=TimeStep;exports2.Transform=Transform;exports2.TreeNode=TreeNode;exports2.Vec2=Vec2;exports2.Vec3=Vec3;exports2.VelocityConstraintPoint=VelocityConstraintPoint;exports2.WeldJoint=WeldJoint;exports2.WheelJoint=WheelJoint;exports2.World=World;exports2.WorldManifold=WorldManifold;exports2.clipSegmentToLine=clipSegmentToLine;exports2.default=planck;exports2.getPointStates=getPointStates;exports2.internal=internal;exports2.mixFriction=mixFriction;exports2.mixRestitution=mixRestitution;exports2.stats=stats;exports2.testOverlap=testOverlap;exports2.testbed=testbed;Object.defineProperties(exports2,{__esModule:{value:true},[Symbol.toStringTag]:{value:"Module"}})}));
;
/* 2D joint model, units in source pixels. Coordinates x-right / y-down.
   Planck 1.4.2. Does not load, create, or store art. */
(function(global){
'use strict';
const DEG=Math.PI/180;
function createRig(pl,world,spec,{x=480,y=490,height=435,unit=128,group=-1,held=true,support=true}={}){
  const V=pl.Vec2;
  const scale=height/spec.extent;
  const origin=spec.points.pelvis;
  const pin=world.createBody(), bodies={},joints=[],parts=spec.parts;
  const vec=(x,y)=>V(x/unit,y/unit);
  const relative=([a,b])=>vec(a*scale,b*scale);
  const position=([a,b])=>vec(x+(a-origin[0])*scale,y+(b-origin[1])*scale);
  let mouse=null,selected='',age=0,poles=null;
  for(const part of parts){
    const q=bodies[part.name]=world.createDynamicBody({
      position:position(part.pivot), userData:part.name, angularDamping:1.85, linearDamping:.20, bullet:true
    });
    const [dx,dy]=part.vector;
    const center=part.shape==='hips'?V():relative([dx/2,dy/2]);
    const shape=part.shape==='circle'?new pl.Circle(relative([dx,dy]),part.radius*scale/unit):
      new pl.Box(Math.max(0.018,(part.length+part.width*.20)*scale/unit/2),Math.max(.016,part.width*scale/unit/2),center,Math.atan2(dy,dx));
    q.createFixture(shape,{density:part.density,friction:part.name.startsWith('foot')?.88:.5,restitution:.12,filterGroupIndex:group});
    if(support)for(const circle of part.support||[]){
      q.createFixture(new pl.Circle(relative([circle.x,circle.y]),circle.r*scale/unit),{density:0,friction:.39,restitution:.075,filterGroupIndex:group});
    }
    if(part.parent){
      const [min,max]=part.limit_degrees;
      const hinge=world.createJoint(new pl.RevoluteJoint({enableLimit:true,lowerAngle:min*DEG,upperAngle:max*DEG,enableMotor:true,motorSpeed:0,maxMotorTorque:0},bodies[part.parent],q,position(part.pivot)));
      const strength=part.name==='head'?21:part.name==='pelvis'?25:part.name.match(/foot|hand/)?2.8:8;
      joints.push({part,hinge,strength});
    }
  }
  function release(){
    if(mouse)world.destroyJoint(mouse);
    mouse=null;selected='';
  }
  function reset(pinned=true){
    release();held=pinned;poles=null;
    bodies.trunk.setType(held?'kinematic':'dynamic');
    for(const p of parts){
      const b=bodies[p.name];
      b.setTransform(position(p.pivot),0);b.setLinearVelocity(V(0,0));b.setAngularVelocity(0);b.setAwake(true);
    }
    for(const {hinge,strength,part} of joints){
      if(part.bend)hinge.setLimits(...part.limit_degrees.map(x=>x*DEG));
      hinge.setMotorSpeed(0);hinge.setMaxMotorTorque(held?strength:strength*.009)
    }
  }
  function drop(){
    release();held=false;bodies.trunk.setType('dynamic');
    for(const {hinge,strength,part} of joints){
      if(part.bend){
        const {rest,max,side}=part.bend,a=rest+hinge.getJointAngle()/DEG;
        const threshold=part.name.startsWith('shin')?25:17;
        const sign=poles?.[part.name]||(Math.abs(a)>threshold?Math.sign(a):side);
        const range=sign===side?part.limit_degrees:sign<0?[-max-rest,12-rest]:[-12-rest,max-rest];
        hinge.setLimits(...range.map(x=>x*DEG));
      }
      hinge.setMotorSpeed(0);hinge.setMaxMotorTorque(strength*.009)
    }
    for(const b of Object.values(bodies))b.setAwake(true);
  }
  function impulse(vx=0,vy=-7,spin=1.65){
    drop();
    const c=bodies.trunk.getWorldCenter();
    for(const b of Object.values(bodies)){
      const p=b.getWorldCenter();
      b.setLinearVelocity(V(vx-(p.y-c.y)*spin,vy+(p.x-c.x)*spin));
      b.setAngularVelocity(spin);
    }
  }
  function grab(x,y,name=null){
    const a=vec(x,y);let best=name&&bodies[name],dist=best?0:Infinity;
    if(!best)for(const p of parts.slice().reverse()){
      const b=bodies[p.name],c=b.getWorldCenter();
      for(let f=b.getFixtureList();f;f=f.getNext())if(f.testPoint(a)){best=b;dist=0;break}
      if(dist===0)break;
      const d=Math.hypot(a.x-c.x,a.y-c.y);
      if(d<dist){dist=d;best=b}
    }
    if(!best||dist*unit>height*.075)return false;
    drop();
    selected=best.getUserData();
    mouse=world.createJoint(new pl.MouseJoint({frequencyHz:5.6,dampingRatio:.9,maxForce:215},pin,best,a));
    return true;
  }
  function move(x,y){if(mouse)mouse.setTarget(vec(x,y))}
  function tick(dt){
    age+=dt;
    if(held)for(const {hinge} of joints)hinge.setMotorSpeed(Math.max(-7,Math.min(7,-15*hinge.getJointAngle())));
  }
  function point(name){
    const b=bodies[name],p=b.getPosition();
    return [p.x*unit,p.y*unit,b.getAngle()];
  }
  // A posed body does not inherit the last throw or a stale mouse force.
  function pose(transforms,bends=null){
    poles=bends||null;
    if(mouse)release();
    if(!held){held=true;bodies.trunk.setType('kinematic')}
    for(const p of parts){
      const b=bodies[p.name],[x,y,a]=transforms[p.name];
      b.setTransform(vec(x,y),a);
      b.setLinearVelocity(V(0,0));b.setAngularVelocity(0);
    }
    world.clearForces();
  }
  function snapshot(){
    return {id:spec.id,scale,unit,axis:'x right, y down',angle:'radians',elapsed:age,
      transforms:Object.fromEntries(parts.map(p=>[p.name,point(p.name)]))};
  }
  function destroy(){release();for(const body of Object.values(bodies))world.destroyBody(body);world.destroyBody(pin)}
  reset(held);
  return {spec,bodies,joints,reset,drop,impulse,grab,release,move,tick,point,pose,snapshot,destroy,scale,
    get held(){return held},get selected(){return selected},get mouse(){return mouse}};
}
if(typeof module!=='undefined'&&module.exports)module.exports=createRig;else global.createRig=createRig;
})(globalThis);

;
const models=CovaMedia.catalog.models,skins=[CovaMedia.catalog.first],frames={},icons=CovaMedia.catalog.icons,samples=CovaMedia.catalog.samples;
;
/* Position-based dynamics in stage pixels. No image dependencies.
   Advance with a fixed 1/120 second step, after moving the skeleton.
   Cloth and fins use edge/shear constraints. Hair ropes use elastic bend
   constraints around their traced rest curve, with continuous UV tangents. */
(function(root){
 'use strict';
 const {min,max,cos,sin,atan2,sqrt,abs,exp,floor}=Math;
 const clamp=(x,a,b)=>min(b,max(a,x)),norm=(x,y)=>sqrt(x*x+y*y);
 const wrap=a=>atan2(sin(a),cos(a));
 function lattice(f) {
  const uv=[],tri=[],[l,t,r,b]=f.bounds,dx=(r-l)/f.nx,dy=(b-t)/f.ny;
  for(let j=0;j<=f.ny;j++)for(let i=0;i<=f.nx;i++){
   const n=uv.length;uv.push([l+i*dx,t+j*dy]);
   if(i&&j){const a=n-f.nx-2,b=a+1,c=n-1;
    if((i+j)%2===0)tri.push(a,b,n,a,n,c);else tri.push(a,b,c,c,b,n)}
  }
  return {uv,tri:new Uint16Array(tri)};
 }
 function surface(rig,f) {
  const tile=rig.spec.visual.parts.find(t=>t.name===f.id),sc=rig.scale;
  const {uv,tri}=lattice(f),rope=!!f.bind,n=f.nodes.length,ix=f.nx+1;
  const nodes=f.nodes.map(([x,y],i)=>({
    u:(x-tile.pivot[0])*sc,v:(y-tile.pivot[1])*sc,
    w:f.mobility[i]/255,active:!!f.contacts[i],radius:(f.thickness?.[i]||0)*sc,
    x:0,y:0,tx:0,ty:0,px:0,py:0,vx:0,vy:0,angle:0,da:0
  }));
  const edges=[],bend=[],areas=[],vertices=uv.map(([u,v])=>({u,v,x:u,y:v,X:0,Y:0})),sz=f.span*sc;
  const fin=f.kind==='wing'||f.kind==='ear',skirt=f.kind==='skirt',hair=f.kind==='hair';
  const radius=0;
  const edge=(i,j,k)=>{
   const a=nodes[i],b=nodes[j];if(a.w+b.w<1e-5)return;
   const dist=norm(a.u-b.u,a.v-b.v);
   edges.push({a,b,dist,k:k/(a.w+b.w)});
  };
  if(rope){
   for(let i=1;i<n;i++){
    edge(i-1,i,.99);
    const a=nodes[i-1],b=nodes[i];
    b.angle=atan2(b.v-a.v,b.u-a.u);
    if(i>1)bend.push({a:nodes[i-2],b:a,c:b,rest:wrap(b.angle-a.angle)});
   }
   for(let i=0;i<vertices.length;i++){
    const v=vertices[i],s=f.bind[i],j=min(n-2,floor(s)),t=s-j;
    const a=nodes[j],b=nodes[j+1];
    v.a=a;v.b=b;v.t=t;
    v.dx=(v.u-tile.pivot[0])*sc-(a.u*(1-t)+b.u*t);
    v.dy=(v.v-tile.pivot[1])*sc-(a.v*(1-t)+b.v*t);
   }
  }else{
   for(let i=0;i<n;i++){
    const row=i%ix;
    if(row>0)edge(i-1,i,fin?.58:skirt?.48:.49);
    if(i>=ix)edge(i-ix,i,fin?.62:.69);
    if(i>=ix&&row>0){
     edge(i-ix-1,i,fin?.23:skirt?.06:.065);
     edge(i-ix,i-1,fin?.23:skirt?.06:.065);
    }
    if(i>=2*ix)edge(i-2*ix,i,fin?.28:.12);
    if(row>1)edge(i-2,i,fin?.22:.09);
   }
  }
  if(!rope)for(let j=0;j<tri.length;j+=3){
   const a=nodes[tri[j]],b=nodes[tri[j+1]],c=nodes[tri[j+2]];
   if(a.w+b.w+c.w<.03)continue;
   areas.push({a,b,c,rest:(b.u-a.u)*(c.v-a.v)-(c.u-a.u)*(b.v-a.v)});
  }
  // Signed-area unilateral constraint. A large grab may compress the cloth,
  // but it may not flip the winding and trap a triangle inside its neighbour.
  function unbend(face){
   const {a,b,c,rest}=face;
   const bx=b.x-a.x,by=b.y-a.y,cx=c.x-a.x,cy=c.y-a.y;
   const violation=rest*(fin?.54:.45)-(bx*cy-by*cx);
   if(violation<=0)return;
   const ax=by-cy,ay=cx-bx;
   const k=violation/(a.w*(ax*ax+ay*ay)+b.w*(cx*cx+cy*cy)+c.w*(bx*bx+by*by)+1e-7);
   a.x+=k*ax*a.w;a.y+=k*ay*a.w;
   b.x+=k*cy*b.w;b.y-=k*cx*b.w;
   c.x-=k*by*c.w;c.y+=k*bx*c.w;
  }
  let X=0,Y=0,C=1,S=0,epoch=0,amount=0,speed=0;
  function project(){
   [X,Y]=rig.point(f.bone);const a=rig.point(f.bone)[2];C=cos(a);S=sin(a);
  }
  function reset(){
   project();
   for(const p of nodes){
    p.x=p.px=p.tx=X+C*p.u-S*p.v;
    p.y=p.py=p.ty=Y+S*p.u+C*p.v;
    p.vx=p.vy=0;
   }
   mesh();speed=0;
  }
  function mesh(){
   if(rope){
    for(let i=1;i<n;i++){
     const a=nodes[i-1],b=nodes[i];
     b.da=wrap(atan2(b.y-a.y,b.x-a.x)-b.angle);
    }
    nodes[0].rot=nodes[1].da;
    for(let i=1;i<n-1;i++)nodes[i].rot=nodes[i].da+wrap(nodes[i+1].da-nodes[i].da)*.5;
    nodes[n-1].rot=nodes[n-1].da;
   }
   amount=0;
   for(let i=0;i<vertices.length;i++){
    const v=vertices[i];
    if(rope){
     const {a,b,t}=v;
     const ang=a.rot+wrap(b.rot-a.rot)*t,c=cos(ang),s=sin(ang);
     v.X=a.x+(b.x-a.x)*t+c*v.dx-s*v.dy;
     v.Y=a.y+(b.y-a.y)*t+s*v.dx+c*v.dy;
    }else{v.X=nodes[i].x;v.Y=nodes[i].y}
    v.x=tile.pivot[0]+((v.X-X)*C+(v.Y-Y)*S)/sc;
    v.y=tile.pivot[1]+((v.Y-Y)*C-(v.X-X)*S)/sc;
    amount=max(amount,abs(v.x-v.u),abs(v.y-v.v));
   }
   epoch++;
  }
  function stretch(e,cap=0){
   const {a,b,dist,k}=e,dx=b.x-a.x,dy=b.y-a.y;
   const d=norm(dx,dy);if(d<1e-7)return;
   let corr;
   if(!cap)corr=k*(1-dist/d);
   else{
    const ratio=d/dist;
    if(abs(ratio-1)<=cap)return;
    corr=(1-clamp(ratio,1-cap,1+cap)/ratio)/(a.w+b.w);
   }
   a.x+=corr*dx*a.w;a.y+=corr*dy*a.w;
   b.x-=corr*dx*b.w;b.y-=corr*dy*b.w;
  }
  function curve(q){
   // Gradient of the signed angle constraint on three successive knots.
   const {a,b,c,rest}=q,x=b.x-a.x,y=b.y-a.y,u=c.x-b.x,v=c.y-b.y;
   const d=x*x+y*y,z=u*u+v*v;if(d<1e-5||z<1e-5)return;
   const diff=wrap(atan2(x*v-y*u,x*u+y*v)-rest);
   const ax=-y/d,ay=x/d,cx=-v/z,cy=u/z,bx=-ax-cx,by=-ay-cy;
   const k=abs(diff)>.54?.7:f.kind==='tail'?.19:.135;
   const lambda=-k*diff/(a.w/d+c.w/z+b.w*(bx*bx+by*by));
   a.x+=lambda*a.w*ax;a.y+=lambda*a.w*ay;
   b.x+=lambda*b.w*bx;b.y+=lambda*b.w*by;
   c.x+=lambda*c.w*cx;c.y+=lambda*c.w*cy;
  }
  function step(dt,o){
   project();
   const weight=o.strength??1;
   const drag=exp(-f.drag*dt);
   const gravity=(o.gravity??1536)*f.grav*dt*dt;
   const restore=min(.65,f.omega*f.omega*dt*dt);
   const move=max(2,sz*f.travel)*weight;
   const left=(o.left??0)+radius,right=(o.right??920)-radius;
   const top=(o.top??0)+radius,bottom=(o.floor??620)-radius;
   const pull=o.grab?.id===f.id?o.grab:null;
   let lx=0,ly=0,rx=0,ry=0;
   if(skirt){
    for(const side of ['L','R']){
     const name='thigh_'+side;
     if(!rig.bodies[name])continue;
     const a=rig.point(name)[2],v=rig.spec.parts.find(p=>p.name===name).vector;
     const dx=((cos(a)-C)*v[0]-(sin(a)-S)*v[1])*sc;
     const dy=((sin(a)-S)*v[0]+(cos(a)-C)*v[1])*sc;
     if(side==='L'){lx=dx;ly=dy}else{rx=dx;ry=dy}
    }
   }
   speed=0;
   for(let i=0;i<n;i++){
    const p=nodes[i],w=p.w,x=X+C*p.u-S*p.v,y=Y+S*p.u+C*p.v;
    const vx=x-p.tx,vy=y-p.ty,dx=p.x-p.tx,dy=p.y-p.ty;
    const sx=(p.x-p.px-p.vx)*drag,sy=(p.y-p.py-p.vy)*drag;
    const inertia=w*min(1.2,weight)*(fin?.88:rope?.82:1);
    // Damping relative to the moving parent plus a little air resistance.
    const ax=clamp(p.vx-vx-p.vx*.016+(o.flowX||0),-sz*.088,sz*.088)*inertia;
    const ay=clamp(p.vy-vy-p.vy*.016+(o.flowY||0),-sz*.088,sz*.088)*inertia;
    p.px=p.x;p.py=p.y;p.vx=vx;p.vy=vy;p.tx=x;p.ty=y;
    if(w===0){p.x=x;p.y=y;continue}
    let kx=0,ky=0;
    if(skirt){
     const t=(i%ix)/f.nx;
     const u=t*t*(3-2*t);
     const vx=(1-u)*lx+u*rx,vy=(1-u)*ly+u*ry;
     // Slide across the upper thigh. Its outer side lifts the panel,
     // while the centre continues to hang from the sewn waist.
     const side=2*t-1,swing=clamp((C*vx+S*vy)*side/max(1,sz*.36),0,1);
     const lift=w*abs(side)*swing*min(sz*.19,norm(vx,vy)*.26);
     kx=vx*w*(.56+.17*swing)+S*lift;
     ky=vy*w*(.52+.20*swing)-C*lift;
    }
    p.x=x+dx+sx+ax+(kx-dx)*restore;
    p.y=y+dy+sy+ay+(ky-dy)*restore+gravity*inertia;
   }
   const pins=o.pins?.filter(q=>q.id===f.id&&q.weight>0);
   // Spread a grab over the material under the fingertips. This keeps the
   // force finite on high-resolution meshes even for a pointer jump.
   const forces=[];
   function pointLoad(i,x,y,gain){
     const c=nodes[i];if(!c?.w)return;
     const range=sz*(fin?.32:skirt?.235:.18);
     const group=[];
     for(let j=0;j<n;j++){
       const p=nodes[j];if(!p.w)continue;
       const d=rope?abs(j-i)/2.7:norm(p.u-c.u,p.v-c.v)/range;
       if(d>1.55)continue;
       const kernel=exp(-d*d*1.5)*min(1,p.w/max(.14,c.w));
       group.push({p,k:kernel*gain});
     }
     forces.push({c,x,y,group});
   }
   if(pins?.length)for(const q of pins){
     const p=nodes[q.i];if(!p?.w||pull?.i===q.i)continue;
     pointLoad(q.i,p.tx+(C*q.x-S*q.y)*sc,p.ty+(S*q.x+C*q.y)*sc,q.weight*(rope?.36:.33));
   }
   if(pull)pointLoad(pull.i,pull.x,pull.y,.36);
   const passes=rope?(forces.length?20:13):(forces.length?7:4);
   for(let pass=0;pass<passes;pass++){
    if(pass<passes-2)for(const target of forces){
      const {c,x,y,group}=target,dx=x-c.x,dy=y-c.y;
      const lim=sz*(rope?.024:fin?.088:.032),gain=min(1,lim/(norm(dx,dy)+.00001));
      for(const {p,k} of group){p.x+=k*gain*dx;p.y+=k*gain*dy}
    }
    if(rope)for(const q of bend)curve(q);
    if((pass&1)===0)for(let j=edges.length-1;j>=0;j--)stretch(edges[j]);
    else for(const e of edges)stretch(e);
    for(const q of areas)unbend(q);
    for(let i=0;i<n;i++){
     const p=nodes[i];if(!p.w)continue;
     if(o.collide!==false && p.active){
      const y=clamp(p.y,top+p.radius,bottom-p.radius),x=clamp(p.x,left+p.radius,right-p.radius);
      if(y!==p.y){p.x+=(p.px-p.x)*.12;p.y=y}
      if(x!==p.x){p.y+=(p.py-p.y)*.12;p.x=x}
     }
     const x=p.x-p.tx,y=p.y-p.ty;
     // Keep the roots attached even when the editor teleports a hand.
     let limit=move*p.w;
     if(rope)limit=min(limit,sz*(i/(n-1))*1.4);
     if(rope&&p.active&&o.collide!==false)limit=max(limit,p.ty-bottom+p.radius,top+p.radius-p.ty,p.tx-right+p.radius,left+p.radius-p.tx);
     if(hair&&p.w<.3)limit*=.45;
     const d2=x*x+y*y;
     if(d2>limit*limit){
      const r=limit/sqrt(d2);p.x=p.tx+x*r;p.y=p.ty+y*r;
     }
    }
   }
   // Keep local compression and extension bounded at arbitrary pull speeds.
   // The stretch limit does not suppress ordinary swinging or curvature.
   const strain=rope?.11:fin?.23:.31;
   for(let solve=0;solve<5;solve++){
    let over=false;
    for(let i=0;i<edges.length;i++){
     const e=edges[solve%2?i:edges.length-1-i],dx=e.a.x-e.b.x,dy=e.a.y-e.b.y;
     const d=dx*dx+dy*dy;
     if(d<e.dist*e.dist*(1-strain)**2||d>e.dist*e.dist*(1+strain)**2){
      stretch(e,strain);over=true;
     }
    }
    if(!over)break;
   }
   // The fall may have pushed the rest target through the floor.
   // Give the active edge contact priority over its preferred shape.
   if(o.collide!==false){
    for(let j=0;j<2;j++){
     let contact=false;
     for(const p of nodes)if(p.w&&p.active){
      const u=clamp(p.x,left+p.radius,right-p.radius),v=clamp(p.y,top+p.radius,bottom-p.radius);
      if(abs(u-p.x)+abs(v-p.y)<.01)continue;
      const gain=rope?1:min(1,p.w*2);
      p.x+=(u-p.x)*gain;p.y+=(v-p.y)*gain;contact=true;
     }
     if(!contact)break;
     if(!rope)for(const q of areas)unbend(q);
     if(j===0)for(const e of edges)stretch(e,strain);
    }
   }
   if(!rope)for(const q of areas)unbend(q);
   for(const p of nodes)speed=max(speed,abs(p.x-p.px-p.vx),abs(p.y-p.py-p.vy),abs(p.vx),abs(p.vy));
   mesh();
  }
  function save(){
   return nodes.map(p=>[+(((p.x-X)*C+(p.y-Y)*S-p.u)/sc).toFixed(4),+(((p.y-Y)*C-(p.x-X)*S-p.v)/sc).toFixed(4)]);
  }
  function load(data){
   reset();if(!Array.isArray(data)||data.length!==nodes.length)return;
   for(let i=0;i<n;i++){
    const p=nodes[i];if(!p.w)continue;
    const a=data[i];if(!Array.isArray(a)||!Number.isFinite(a[0]+a[1]))continue;
    const x=clamp(a[0]*sc,-sz,sz),y=clamp(a[1]*sc,-sz,sz);
    p.x=p.px=p.tx+C*x-S*y;p.y=p.py=p.ty+S*x+C*y;
   }
   mesh();
  }
  reset();
  return {f,tile,vertices,tri,nodes,edges,step,reset,save,load,get epoch(){return epoch},get amount(){return amount},get speed(){return speed}};
 }
 function create(rig){
  const list=(rig.spec.visual.flex||[]).map(f=>surface(rig,f));
  const byId=Object.fromEntries(list.map(m=>[m.f.id,m]));
  let grab=null,age=0,quiet=0;
  function reset(){for(const m of list)m.reset();grab=null;age=quiet=0}
  function step(dt,options={}){
   if(!options.strength&&options.strength!==undefined){if(age>0)reset();return}
   age+=dt;
   let speed=0;
   const opt={...options,grab};
   for(const m of list){m.step(dt,opt);speed=max(speed,m.speed)}
   if(speed<.012&&!grab)quiet++;else quiet=0;
  }
  function nearest(id,x,y){
   const m=byId[id];if(!m)return null;
   let dist=Infinity,i=-1;
   for(let j=0;j<m.nodes.length;j++){
    const p=m.nodes[j];if(!p.active||p.w<.115)continue;
    const d=norm(p.x-x,p.y-y);
    if(d<dist){dist=d;i=j}
   }
   if(i<0||dist>max(19,m.f.span*rig.scale*.2))return null;
   return {i,dist,node:m.nodes[i]};
  }
  function pick(id,x,y,index){
   const i=index??nearest(id,x,y)?.i;
   if(i==null||!byId[id]?.nodes[i]?.w)return false;
   grab={id,i,x,y};quiet=0;return true;
  }
  function hold(){
   if(!grab)return null;
   const {id,i}=grab,m=byId[id],p=m.nodes[i],a=rig.point(m.f.bone)[2],sc=rig.scale,lim=m.f.span;
   const dx=grab.x-p.tx,dy=grab.y-p.ty;
   return {id,i,x:clamp((dx*cos(a)+dy*sin(a))/sc,-lim,lim),y:clamp((dy*cos(a)-dx*sin(a))/sc,-lim,lim),weight:1};
  }
  function save(){return Object.fromEntries(list.map(m=>[m.f.id,m.save()]))}
  function load(data){for(const m of list)m.load(data?.[m.f.id]);grab=null;age=quiet=0}
  return {list,byId,reset,step,pick,nearest,hold,save,load,move(x,y){if(grab){grab.x=x;grab.y=y}},release(){grab=null},wake(){quiet=0},
    get grab(){return grab},get sleeping(){return quiet>20},get age(){return age}};
 }
 const api={create,lattice};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Fabric=api;
})(globalThis);

;
/* Seam-free CPU triangle rasterizer. Input and output are texture-local.
   One premultiplied bilinear sample per texel, including at transparent edges.
   The untouched original PNG takes the fast path when the mesh is at rest. */
(function(root){
 'use strict';
 const {min,max,abs,floor,ceil}=Math;
 const cache=new WeakMap();
 let make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 function setFactory(fn){make=fn}
 function init(layer,w,h){
  const c=make(w,h),b=c.getContext('2d',{willReadFrequently:true});
  if(layer.rect)b.drawImage(layer.image,...layer.rect,0,0,w,h);else b.drawImage(layer.image,0,0);
  const bits=b.getImageData(0,0,w,h),bytes=bits.data;
  // Premultiplication is kept in 16 bits. No change to the source image.
  const tex=new Uint16Array(bytes.length);
  for(let i=0;i<bytes.length;i+=4){
   const alpha=bytes[i+3];tex[i+3]=alpha;
   for(let j=0;j<3;j++)tex[i+j]=bytes[i+j]*alpha;
  }
  const mem={c,b,tex,w,h,epoch:-1,stamp:null,output:null,rw:0,rh:0};
  cache.set(layer,mem);return mem;
 }
 function raster(vertices,index,r,ox,oy,width,height,scale){
  const data=r.output.data,tex=r.tex,w=r.w,h=r.h,stride=w*4;
  data.fill(0);
  for(let i=0;i<index.length;i+=3){
   const a=vertices[index[i]],b=vertices[index[i+1]],c=vertices[index[i+2]];
   const ax=(a.x-ox)*scale-.5,ay=(a.y-oy)*scale-.5;
   const bx=(b.x-ox)*scale-.5,by=(b.y-oy)*scale-.5;
   const cx=(c.x-ox)*scale-.5,cy=(c.y-oy)*scale-.5;
   const denom=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
   if(abs(denom)<1e-7)continue;
   const mx=(cy-ay)/denom,my=(ax-cx)/denom,nx=(ay-by)/denom,ny=(bx-ax)/denom;
   const x1=max(0,ceil(min(ax,bx,cx)-1e-5)),x2=min(width-1,floor(max(ax,bx,cx)+1e-5));
   const y1=max(0,ceil(min(ay,by,cy)-1e-5)),y2=min(height-1,floor(max(ay,by,cy)+1e-5));
   const du=b.u-a.u,dv=b.v-a.v,eu=c.u-a.u,ev=c.v-a.v;
   for(let y=y1;y<=y2;y++){
    let m=(x1-ax)*mx+(y-ay)*my,n=(x1-ax)*nx+(y-ay)*ny;
    let off=(y*r.rw+x1)*4;
    for(let x=x1;x<=x2;x++,m+=mx,n+=nx,off+=4){
     if(m<-.00001||n<-.00001||m+n>1.00001)continue;
     const u=min(w-1.00001,max(0,a.u-.5+m*du+n*eu)),v=min(h-1.00001,max(0,a.v-.5+m*dv+n*ev));
     const xx=u|0,yy=v|0,fx=u-xx,fy=v-yy;
     const p=(yy*w+xx)*4,q=p+stride;
     const l=(1-fx)*(1-fy),s=fx*(1-fy),t=(1-fx)*fy,k=fx*fy;
     const A=l*tex[p+3]+s*tex[p+7]+t*tex[q+3]+k*tex[q+7];
     if(A<.5)continue;
     if(data[off+3]>A&&denom<0)continue;
     data[off+3]=A;
     for(let j=0;j<3;j++)data[off+j]=(l*tex[p+j]+s*tex[p+4+j]+t*tex[q+j]+k*tex[q+4+j])/A;
    }
   }
  }
 }
 function draw(ctx,layer,m){
  if(!m||m.amount<.025)return false;
  const w=layer.rect?layer.rect[2]:layer.image.naturalWidth||layer.image.width,h=layer.rect?layer.rect[3]:layer.image.naturalHeight||layer.image.height;
  if(w!==m.tile.rect[2]||h!==m.tile.rect[3])return false;
  const r=cache.get(layer)||init(layer,w,h);
  if(m.epoch!==r.epoch||r.stamp!==m){
   let x=Infinity,y=Infinity,u=-Infinity,v=-Infinity;
   for(const a of m.vertices){x=min(x,a.x);y=min(y,a.y);u=max(u,a.x);v=max(v,a.y)}
   x=floor(x)-1;y=floor(y)-1;
   const scale=max(w,h)<150?2:1;
   const W=ceil((u-x+1)*scale),H=ceil((v-y+1)*scale);
   if(!W||!H||W*H>8e6)return false;
   if(W>r.rw||H>r.rh){
    r.c.width=r.rw=max(r.rw,ceil(W/48)*48);
    r.c.height=r.rh=max(r.rh,ceil(H/48)*48);
    r.output=r.b.createImageData(r.rw,r.rh);
   }
   raster(m.vertices,m.tri,r,x,y,W,H,scale);
   // Upload the cleared border too. A downscaled draw filters beyond the source rect.
   r.b.putImageData(r.output,0,0);r.epoch=m.epoch;r.stamp=m;r.dst=[0,0,W,H,x,y,W/scale,H/scale];
  }
  ctx.drawImage(r.c,...r.dst);return true;
 }
 const api={draw,setFactory,canvas:(w,h)=>make(w,h)};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.RigWarp=api;
})(globalThis);

;
/* Pose coordinates: screen-pixel pelvis and parent-relative rotations in
   radians from the traced pose. FK always reconstructs the same bone lengths. */
(function(root){
 'use strict';
 const {cos,sin,abs,atan2,hypot,min,max,acos,PI}=Math;
 const clamp=(n,a,b)=>min(b,max(a,n)),wrap=a=>atan2(sin(a),cos(a)),D=PI/180;
 const rotate=(x,y,a)=>[cos(a)*x-sin(a)*y,sin(a)*x+cos(a)*y];
 const copy=p=>({x:p.x,y:p.y,...(p.face?{face:structuredClone(p.face)}:{}),angles:{...p.angles},...(p.bends?{bends:{...p.bends}}:{}),pins:(p.pins||[]).map(q=>({...q}))});
 function capture(rig){
  const [x,y]=rig.point('pelvis'),angles={};
  for(const p of rig.spec.parts)angles[p.name]=wrap(rig.point(p.name)[2]-(p.parent?rig.point(p.parent)[2]:0));
  return {x,y,angles,pins:[],...(rig.face?{face:structuredClone(rig.face)}:{})};
 }
 function checkedFace(face){
   const bad=()=>{throw Error('Проверьте настройки мимики')};
   if(!face||!Array.isArray(face.v)||face.v.length!==5||!face.v.every(i=>Number.isInteger(i)&&i>=-1&&i<=65536))bad();
   const out={v:face.v.slice()};
   if(face.t!=null){
    if(typeof face.t!=='object')bad();
    for(let [k,v]of Object.entries(face.t)){
     if(!/^[0-4]$/.test(k)||!Array.isArray(v)||v.length!==5||!v.every(Number.isFinite)||abs(v[0])>1||abs(v[1])>1||v[2]<.1||v[2]>4||abs(v[3])>PI||![0,1].includes(v[4]))bad();
     (out.t??={})[k]=v.slice()
    }
   }
   return out
 }
 function checked(data,spec){
  if(!data||![data.x,data.y].every(Number.isFinite)||data.x< -50||data.x>970||data.y< -50||data.y>700)throw Error('Проверьте координаты таза');
  const out={x:data.x,y:data.y,angles:{},pins:[]};
  if(data.face!==undefined)out.face=checkedFace(data.face);
  if(data.bends){
   for(const b of spec.parts)if(b.bend&&[1,-1].includes(data.bends[b.name]))(out.bends??={})[b.name]=data.bends[b.name];
  }
  if(data.pins!==undefined){
   if(!Array.isArray(data.pins)||data.pins.length>128)throw Error('Слишком много точек крепления');
   for(const q of data.pins){
    const f=spec.visual.flex.find(f=>f.id===q?.id);
    if(!f||!Number.isInteger(q.i)||!(f.mobility[q.i]>0)||![q.x,q.y,q.weight].every(Number.isFinite)||q.weight<0||q.weight>1||abs(q.x)>f.span*2||abs(q.y)>f.span*2)throw Error('Неизвестная точка сетки');
    out.pins.push({id:q.id,i:q.i,x:q.x,y:q.y,weight:q.weight});
   }
  }
  for(const p of spec.parts){
   const a=data.angles?.[p.name];if(!Number.isFinite(a)||abs(a)>PI*4)throw Error('Не найден угол «'+p.name+'»');
   out.angles[p.name]=abs(a)<=PI||p.bend?a:wrap(a);
  }
  return out;
 }
 // Angles are offsets from different drawings. Measure the drawn elbow
 // or knee before choosing the side and limits for that particular joint.
 const heading=b=>atan2(b.vector[1],b.vector[0]);
 function calibrate(spec){
  const idx=Object.fromEntries(spec.parts.map(b=>[b.name,b]));
  const rnd=t=>Math.round(t*10000)/10000;
  for(const b of spec.parts){
   if(/^(forearm|shin)_/.test(b.name)){
     const arm=b.name.startsWith('fore'),a=idx[b.parent];
     const bias=wrap(heading(b)-heading(a))/D;
     const sign=abs(bias)>(arm?17:25)?Math.sign(bias):b.name.endsWith('L')?-1:1;
     const arc=min(179,max(arm?149:136,abs(bias)+(arm?9:3)));
     const back=max(arm?17:12,-bias*sign+1);
     b.bend={rest:rnd(bias),side:sign,max:rnd(arc)};
     b.pose_degrees=[rnd(-arc-bias),rnd(arc-bias)];
     b.limit_degrees=(sign<0?[-arc-bias,back-bias]:[-back-bias,arc-bias]).map(rnd);
   }else if(/^(upper_arm|thigh)_/.test(b.name)){
     const arm=b.name.startsWith('upper'),left=b.name.endsWith('L');
     const bias=wrap(heading(b)-PI/2)/D;
     const span=arm?162:104,across=arm?111:62;
     const needed=arm?118:99;
     let lo=min(-needed,(left?-across:-span)-bias),hi=max(needed,(left?span:across)-bias);
     if(bias>107||bias< -107){lo=-162;hi=162}
     b.limit_degrees=[rnd(max(lo,-179)),rnd(min(179,hi))];
   }
  }
  return spec;
 }
 function bounds(p,limits=true){return limits&&p.parent?(p.pose_degrees||p.limit_degrees).map(x=>x*D):[-PI,PI]}
 function within(a,l,h){
   const mid=(l+h)/2;
   return clamp(mid+wrap(a-mid),l,h);
 }
 function set(p,bone,a,limits=true){
   const [lo,hi]=bounds(bone,limits);p.angles[bone.name]=within(a,lo,hi);
   if(p.bends&&bone.bend)delete p.bends[bone.name];
 }
 function chain(spec,id){
   const side=id.slice(-1),arm=/^(hand|forearm|upper_arm)_/.test(id);
   if(!arm&&!/^(thigh|shin|foot)_/.test(id))return null;
   const B=spec.parts.find(b=>b.name===(arm?'forearm_':'shin_')+side);
   return B&&[spec.parts.find(b=>b.name===B.parent),B];
 }
 function direction(p,b){
   const e=b.bend;if(!e)return 0;
   const t=wrap(e.rest*D+p.angles[b.name]);
   return p.bends?.[b.name]||(abs(t)>(b.name.startsWith('shin')?25:17)*D?Math.sign(t):e.side);
 }
 // Reflection across the shoulder-to-wrist / hip-to-ankle line changes
 // the pole without translating the end effector when within its arc.
 function reverse(rig,p,id,limit=true){
   const c=chain(rig.spec,id);if(!c)return;
   const [a,b]=c,bias=wrap(heading(b)-heading(a)),side=-direction(p,b)||-1;
   const current=wrap(bias+p.angles[b.name]);
   const bend=side*max(10*D,abs(current));
   const off=q=>atan2(b.length*sin(q),a.length+b.length*cos(q));
   set(p,a,p.angles[a.name]+off(current)-off(bend),limit);
   set(p,b,bend-bias,limit);
   (p.bends??={})[b.name]=side;
 }
 function skeleton(rig,pose){
  const idx=Object.fromEntries(rig.spec.parts.map(p=>[p.name,p])),out={};
  const [u,v]=rotate(...idx.trunk.vector,pose.angles.trunk);
  const sc=rig.scale;
  out.trunk=[pose.x-sc*u,pose.y-sc*v,pose.angles.trunk];
  for(const p of rig.spec.parts){
   if(!p.parent)continue;
   const [x,y,a]=out[p.parent],t=idx[p.parent];
   const [dx,dy]=rotate(p.pivot[0]-t.pivot[0],p.pivot[1]-t.pivot[1],a);
   out[p.name]=[x+dx*sc,y+dy*sc,a+pose.angles[p.name]];
  }
  return out;
 }
 function apply(rig,p){rig.face=p.face;rig.pose(skeleton(rig,p),p.bends)}
 function jointTip(rig,b){
  const [x,y,t]=rig.point(b.name),[u,v]=rotate(...b.vector,t);
  return [x+rig.scale*u,y+rig.scale*v]
 }
 // Solve in the plane of the two links, including a picked texel on a
 // prop. Compare both solutions as well as the endpoints of each hinge.
 // Prefer the previous pole at near-extension, where the two roots meet.
 function reach(rig,p,first,second,x,y,limits=true){
  const s=skeleton(rig,p),[X,Y]=s[first.name],parent=s[first.parent][2];
  const dx=(x-X)/rig.scale,dy=(y-Y)/rig.scale;
  const a=hypot(...first.vector),b=hypot(...second.vector),A=heading(first),B=heading(second);
  const d=hypot(dx,dy),dir=d<.001?A+parent+p.angles[first.name]:atan2(dy,dx);
  const elbow=acos(clamp((d*d-a*a-b*b)/(2*a*b),-1,1));
  let [l,h]=bounds(second,limits);const [l0,h0]=bounds(first,limits);
  const bias=second.bend?.rest*D||0,sign=direction(p,second);
  // A limited hinge cannot jump through the limb to the other
  // branch when a target is outside the available shoulder arc.
  if(sign&&limits){
    if(sign>0)l=max(l,min(-bias,p.angles[second.name]));
    else h=min(h,max(-bias,p.angles[second.name]));
  }
  let best=Infinity,alpha=0,beta=0;
  const choices=[elbow-(B-A),-elbow-(B-A),l,h,p.angles[second.name],-(B-A),-bias];
  for(const angle of [l0,h0]){
    const fx=dx-a*cos(A+parent+angle),fy=dy-a*sin(A+parent+angle);
    choices.push(atan2(fy,fx)-B-parent-angle);
  }
  for(const angle of choices){
   const v=within(angle,l,h),off=B-A+v;
   const u=within(dir-atan2(b*sin(off),a+b*cos(off))-A-parent,l0,h0);
   const g=parent+A+u;
   const X=a*cos(g)+b*cos(g+off),Y=a*sin(g)+b*sin(g+off);
   const diff=hypot(wrap(u-p.angles[first.name]),wrap(v-p.angles[second.name]));
   const cross=max(0,-sign*wrap(bias+v));
   const cost=(dx-X)**2+(dy-Y)**2+((a+b)*.000005*diff)**2+((a+b)*.064*min(1,cross))**2;
   if(cost<best){best=cost;alpha=u;beta=v}
  }
  p.angles[first.name]=alpha;p.angles[second.name]=beta;
 }
 // Each gesture uses one starting pose. The pointer can be on an opaque
 // texel of the hand, shoe or attached prop, well away from the joint.
 // Solve for that texel, so a bent arm does not slide out of the grasp.
 function begin(rig,p,id,x,y,tool='auto',limits=true,options={}){
  const idx=Object.fromEntries(rig.spec.parts.map(b=>[b.name,b]));
  const b=idx[id];if(!b)return null;
  const saved=copy(p),s=skeleton(rig,p),[cx,cy]=id==='trunk'?[p.x,p.y]:s[id];
  const side=id.slice(-1),arm=/^(hand|forearm)_/.test(id);
  const A=idx[(arm?'upper_arm_':'thigh_')+side],B=idx[(arm?'forearm_':'shin_')+side];
  let kind=tool==='move'||tool==='auto'&&(id==='trunk'||id==='pelvis')?'move':
     tool==='auto'&&/^(hand|forearm|shin|foot)_/.test(id)?'ik':'turn';
  const bend=options.hinge&&chain(rig.spec,id)?.[1];
  const end=bend?jointTip(rig,bend):null;
  let tip=kind==='ik'?jointTip(rig,B):null,link=B;
  if(kind==='ik'&&options.contact){
    const [u,v,a]=s[B.name],dx=(x-u)/rig.scale,dy=(y-v)/rig.scale;
    const length=hypot(dx,dy);
    if(length>max(.30*B.length,1)){
      link={...B,vector:rotate(dx,dy,-a),length};
      tip=[x,y];
    }
  }
  // A touch nearly on a pivot has little leverage. Add a virtual lever
  // in the original direction and keep the starting transform continuous.
  const r=max(0,(options.lever||0)-hypot(x-cx,y-cy));
  const [rx,ry]=rotate(...b.vector,s[id][2]);
  const lx=r*rx/(b.length||1),ly=r*ry/(b.length||1);
  const turn=atan2(y-cy+ly,x-cx+lx);
  const [left,top,right,bottom]=options.range||[18,18,902,615];
  function move(X,Y){
   const result=copy(saved);
   if(abs(X-x)+abs(Y-y)<1e-5)return result;
   if(kind==='move'){
    result.x=clamp(saved.x+X-x,left,right);
    result.y=clamp(saved.y+Y-y,top,bottom);
   }else if(kind==='ik'){
    reach(rig,result,A,link,tip[0]+X-x,tip[1]+Y-y,limits);
   }else{
    const angle=atan2(Y-cy+ly,X-cx+lx)-turn;
    set(result,b,saved.angles[id]+angle,limits);
    if(bend){
      const [ex,ey,rot]=skeleton(rig,result)[bend.name];
      if(hypot(end[0]-ex,end[1]-ey)>bend.length*rig.scale*.1){
       set(result,bend,atan2(end[1]-ey,end[0]-ex)-heading(bend)-rot+result.angles[bend.name],limits);
      }
    }
   }
   return result;
  }
  const channels=kind==='ik'?[A.name,B.name]:kind==='turn'?(bend?[id,bend.name]:[id]):[];
  return {move,id,kind,saved,channels};
 }
 function interpolate(a,b,t){
  const p={x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,angles:{}};
  for(const k of Object.keys(a.angles)){
   const delta=b.angles[k]-a.angles[k];
   p.angles[k]=/^(forearm|shin)_/.test(k)?a.angles[k]+delta*t:wrap(a.angles[k]+wrap(delta)*t);
  }
  const f=(t<1?a:b).face;if(f)p.face=structuredClone(f);
  const bends=(t<.5?a:b).bends;if(bends)p.bends={...bends};
  p.pins=[];
  for(const q of a.pins||[]){
   const r=(b.pins||[]).find(x=>x.i===q.i&&x.id===q.id);
   const w=r?r.weight:0;
   p.pins.push({...q,x:r?q.x+(r.x-q.x)*t:q.x,y:r?q.y+(r.y-q.y)*t:q.y,weight:q.weight*(1-t)+w*t});
  }
  for(const q of b.pins||[])if(!(a.pins||[]).some(x=>x.id===q.id&&x.i===q.i))p.pins.push({...q,weight:q.weight*t});
  return p;
 }
 function duration(clip){
  let d=0;for(let i=0;i<clip.keys.length;i++)if(clip.loop||i<clip.keys.length-1)d+=clip.keys[i].dt;
  return d;
 }
 function at(clip,time){
  const k=clip.keys,l=k.length,total=duration(clip);
  if(l===0)return null;if(total<=0)return {pose:copy(k[0].pose),index:0,fraction:0};
  let t=max(0,time);if(clip.loop)t%=total;
  for(let i=0;i<l;i++){
   if(!clip.loop&&i===l-1)return {pose:copy(k[i].pose),index:i,fraction:0};
   const {pose,dt,ease}=k[i],next=k[(i+1)%l];
   if(t<dt-1e-8){
    let u=max(0,t/dt);
    if(ease==='smooth'){
      const [a,b]=k[i].span||[0,1],curve=x=>x*x*(3-2*x),n=curve(b)-curve(a);
      if(n>1e-13)u=max(0,min(1,(curve(a+u*(b-a))-curve(a))/n));
    }else if(ease==='hold')u=0;
    return {pose:interpolate(pose,next.pose,u),index:i,fraction:t/dt};
   }
   t-=dt;
  }
  const last=clip.loop?0:l-1;
  return {pose:copy(k[last].pose),index:last,fraction:0}
 }
 function split(clip,t){
  const atTime=at(clip,t);
  if(!atTime||clip.keys.length>=4096)return -1;
  const {index,fraction,pose}=atTime,k=clip.keys[index],left=k.dt*fraction,right=k.dt-left;
  if(min(left,right)<1e-7-1e-10)return -1;
  const q={pose,ease:k.ease,dt:max(1e-7,right)};
  if(k.ease==='smooth'){
    const [a,b]=k.span||[0,1],pivot=a+fraction*(b-a);
    k.span=[a,pivot];q.span=[pivot,b];
  }
  k.dt=max(1e-7,left);clip.keys.splice(index+1,0,q);
  return index+1;
 }
 function read(obj,spec){
  if(obj?.format!=='cova-animation-v1'||obj.id!==spec.id||!Array.isArray(obj.keys)||!obj.keys.length||obj.keys.length>4096)throw Error('Нужен файл анимации .json этой модели');
  const out={format:obj.format,id:spec.id,loop:!!obj.loop,keys:[]};
  for(const k of obj.keys){
   if(!k||!['smooth','linear','hold'].includes(k.ease)||!Number.isFinite(k.dt)||k.dt<1e-7||k.dt>60)throw Error('Проверьте длительность и тип перехода');
   out.keys.push({pose:checked(k.pose,spec),dt:k.dt,ease:k.ease});
   if(k.span!=null&&k.ease==='smooth'){
     if(!Array.isArray(k.span)||k.span.length!==2||!k.span.every(Number.isFinite)||k.span[0]<0||k.span[1]>1||k.span[0]>=k.span[1])throw Error('Проверьте границы плавного перехода');
     out.keys.at(-1).span=k.span.slice();
   }
  }
  return out;
 }
 const api={calibrate,chain,direction,reverse,wrap,copy,checked,bounds,set,capture,apply,skeleton,jointTip,begin,reach,interpolate,duration,at,split,read};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Pose=api;
})(globalThis);

;
/* Original video cutouts. Per-actor choices travel with the pose.
   Slot values are 0 for the actor's own artwork, -1 for removal or an
   atlas identifier plus one. Adjustments are relative to eye spacing. */
(function(root){
 'use strict';
 const {abs,min,max,round,hypot,cos,sin}=Math,all=[0,1,2,3,4];
 const keep=new WeakMap(),pieces=new Map(),revised=new WeakMap();
 let paper,colors,deck,create,loading,loadPack;
 const blank=()=>({v:[0,0,0,0,0]});
 const noChange=f=>!f?.v?.some(Boolean);
 const clip=(x,a,b)=>min(b,max(a,x));
 const reset=()=>{paper=colors=deck=null;loading=null;pieces.clear()};
 function install(manifest,sheet,underlay,factory){
   deck=manifest;colors=sheet;paper=underlay;create=factory;
   pieces.clear();
   for(const row of manifest.items)pieces.set(row.id,row);
   return api;
 }
 function setup(loader){loadPack=loader}
 async function ready(){
  if(deck)return api;
  if(!loadPack)throw Error('Вырезки ещё не подключены');
  if(!loading)loading=Promise.resolve().then(loadPack).then(a=>install(...a)).catch(e=>{loading=null;throw e});
  return loading
 }
 const owner=key=>deck?.bind[key],target=key=>deck?.targets[owner(key)];
 function choose(old,k,slots=all){
  const f=structuredClone(old||blank()),row=pieces.get(k);
  for(const j of slots){
    if(k==null)f.v[j]=0;
    else if(k===-1)f.v[j]=-1;
    else if(row?.parts[j])f.v[j]=k+1;
    else if(slots.length>1)f.v[j]=0;
    if(f.t)delete f.t[j]
  }
  if(f.t&&!Object.keys(f.t).length)delete f.t;
  return noChange(f)?undefined:f
 }
 function tune(old,slots,field,value){
   if(!old)return;
   const f=structuredClone(old);
   for(const j of slots)if(f.v[j]>0){
    const t=f.t??={},a=t[j]??[0,0,1,0,0];
    a[field]=value;
    if(a.every((v,i)=>v===(i===2?1:0)))delete t[j];else t[j]=a;
    if(!Object.keys(t).length)delete f.t
   }
   return f;
 }
 const update=(pose,f)=>{if(f&&!noChange(f))pose.face=structuredClone(f);else delete pose.face;return pose};
 function drawTile(g,im,dst){
   const [x,y,w,h]=dst.rect;
   g.drawImage(im,x,y,w,h,...dst.xy,w,h)
 }
 function clear(g,anchor,face,slots=all){
   g.save();g.imageSmoothingQuality='low';
   for(const j of slots){
     const d=anchor.clear[j];if(d&&face.v[j])drawTile(g,paper,d)
   }
   g.restore()
 }
 function boundary(g,anchor){
   g.beginPath();
   for(const poly of anchor.clip){
    g.moveTo(...poly[0]);
    for(let k=1;k<poly.length;k++)g.lineTo(...poly[k]);g.closePath()
   }
   g.clip()
 }
 function place(g,anchor,face,slots){
   const d=anchor.unit;
   for(const j of slots){
    const src=pieces.get(face.v[j]-1);if(!src)continue;
    const [dx,dy,z,a,m]=face.t?.[j]||[0,0,1,0,0];
    const from=m&&j!==2?(j===0?1:j===1?0:j===3?4:3):j;
    const k=src.parts[from]?from:j,tile=src.parts[k];if(!tile)continue;
    const s=d/src.unit*z;
    g.save();g.translate(...anchor.anchor[j]);g.rotate(anchor.angle);
    g.translate(dx*d,dy*d);g.rotate(a);
    g.scale(m?-s:s,s);g.rotate(-src.angle);
    g.translate(-src.anchors[k][0],-src.anchors[k][1]);drawTile(g,colors,tile);g.restore()
   }
 }
 // Draw a still in original cel coordinates. No resampling or painting of
 // adjacent characters or of the user's own background.
 function paint(g,key,f,clipFace=true){
   const a=target(key);if(!a||noChange(f))return;
   g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
   clear(g,a,f);
   g.save();if(clipFace)boundary(g,a);place(g,a,f,[0,1,2]);g.restore();
   place(g,a,f,[3,4]);g.restore();
 }
 function cel(bitmap,key,f,l,t){
   if(!target(key)||noChange(f))return bitmap;
   let image=revised.get(bitmap);
   if(!image){image=create(bitmap.width,bitmap.height);revised.set(bitmap,image)}
   const g=image.getContext('2d');
   g.save();g.clearRect(0,0,image.width,image.height);g.drawImage(bitmap,0,0);
   g.globalCompositeOperation='source-atop';
   g.translate(-l,-t);paint(g,key,f);g.restore();return image
 }
 function editable(rig,layers,view){
    const f=rig.face,key=view?.cel||rig.spec.id,anchor=target(key);
    if(!anchor||noChange(f))return layers;
    const cache=keep.get(layers)||new Map(),id=key+'/'+JSON.stringify(f);
    const cacheHit=cache.get(id);
    if(cacheHit&&cacheHit.head===layers.head?.image&&cacheHit.hair===layers.hair?.image)return cacheHit.out;
    const out={...layers};
    const sc=view?rig.scale:1,[x,y]=rig.spec.points.pelvis,[X,Y]=view?.points.pelvis||[x,y];
    for(const name of ['head','hair']){
      const src=layers[name],base=rig.spec.visual.parts.find(p=>p.name===name);
      if(!base||!src?.image)continue;
      const [ox,oy]=base.origin,[w,h]=base.rect.slice(2),img=create(w,h),g=img.getContext('2d');
      if(src.rect)g.drawImage(src.image,...src.rect,0,0,w,h);else g.drawImage(src.image,0,0,w,h);
      g.translate(x-ox,y-oy);g.scale(1/sc,1/sc);g.translate(-X,-Y);
      g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
      g.globalCompositeOperation='source-atop';
      clear(g,anchor,f,all);
      if(name==='head'){g.save();place(g,anchor,f,[0,1,2]);g.restore()}
      if(name==='hair'){
        // A few dark lashes belong to the same connected ink path as the
        // bangs. Only the previously measured facial window may show below.
        g.save();boundary(g,anchor);place(g,anchor,f,[0,1,2]);g.restore()
      }
      out[name]={...src,image:img,rect:null};
    }
    for(let i=0;i<2;i++){
      const label=i?'brow_R':'brow_L';if(out[label]&&f.v[3+i])out[label]={...out[label],visible:false}
    }
    if(cache.size>=4)cache.delete(cache.keys().next().value);
    cache.set(id,{out,head:layers.head?.image,hair:layers.hair?.image});keep.set(layers,cache);
    return out
 }
 function brows(g,rig,view){
   const face=rig.face;if(!face?.v?.slice(3).some(v=>v>0))return;
   const anchor=target(view?.cel||rig.spec.id);if(!anchor)return;
   const [x,y,a]=rig.point('head'),[u,v]=(view||rig.spec).points.neck,scale=view?1:rig.scale;
   g.save();g.translate(x,y);g.rotate(a);g.scale(scale,scale);g.translate(-u,-v);
   place(g,anchor,face,[3,4]);g.restore()
 }
 function thumbnail(g,id,slots=all,side=1){
    const src=pieces.get(id);if(!src)return;
    const {width:w,height:h}=g.canvas;
    g.clearRect(0,0,w,h);g.imageSmoothingQuality='high';
    const full=slots.length>2;
    if(full){const [l,r]=src.anchors;
      const z=min(w/2.2,h/1.84)/src.unit;
      g.save();g.translate(.5*w,.46*h);g.scale(z,z);g.rotate(-src.angle);g.translate(-(l[0]+r[0])/2,-(l[1]+r[1])/2);
      for(let k=0;k<5;k++)if(src.parts[k])drawTile(g,colors,src.parts[k]);
      g.restore();return
    }
    const parts=slots.map(k=>src.parts[k]).filter(Boolean);if(!parts.length)return;
    const a=min(...parts.map(p=>p.xy[0])),b=min(...parts.map(p=>p.xy[1]));
    const c=max(...parts.map(p=>p.xy[0]+p.rect[2])),d=max(...parts.map(p=>p.xy[1]+p.rect[3]));
    const t=src.angle,x=(a+c)*.5,y=(b+d)*.5;
    const z=min(w*.78/(abs((c-a)*cos(t))+abs((d-b)*sin(t))),h*.65/(abs((d-b)*cos(t))+abs((c-a)*sin(t))));
    g.save();g.translate(w*.5,h*.5);g.scale(z,z);g.rotate(-t);g.translate(-x,-y);
    for(const p of parts)drawTile(g,colors,p);g.restore();
 }
 function original(id,slots=all){
    const row=pieces.get(id);if(!row)return null;
    const parts=slots.map(j=>row.parts[j]).filter(Boolean);
    if(!parts.length)return null;
    const l=min(...parts.map(p=>p.xy[0])),t=min(...parts.map(p=>p.xy[1]));
    const r=max(...parts.map(p=>p.xy[0]+p.rect[2])),b=max(...parts.map(p=>p.xy[1]+p.rect[3]));
    const image=create(r-l,b-t),g=image.getContext('2d');
    g.translate(-l,-t);for(const p of parts)drawTile(g,colors,p);
    return image;
 }
 const png=(id,slots=all)=>Sequence.cropRGBA(colors.src,slots.map(j=>pieces.get(id)?.parts[j]).filter(Boolean));
 const blink=key=>({V:1264,T:780,H:146,D:1248})[pieces.get(owner(key))?.group]??224;
 const api={blink,png,original,reset,install,setup,ready,all,blank,noChange,choose,tune,update,target,owner,paint,cel,clear,place,editable,brows,thumbnail,
   get deck(){return deck},row:id=>pieces.get(id),get available(){return !!deck}};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FaceKit=api;
})(globalThis);

;
const localFeatures=null;
;
/* Same renderer for a single local HTML and the shareable version.
   A hosted copy loads only immutable built-in assets. No user file,
   pose or project is sent to a server. */
const Assets=(()=>{
 'use strict';
 const web=globalThis.CovaMedia,waiting=new Map();
 function one(k,job){
   if(!waiting.has(k))waiting.set(k,Promise.resolve().then(job).finally(()=>waiting.delete(k)));
   return waiting.get(k)
 }
 async function skin(n){
   if(skins[n])return skins[n];
   return one('rig'+n,async()=>skins[n]=await web.read('rig'+n));
 }
 async function photo(n){
   const name=models[n].source.file.split('/').pop();
   if(!frames[name])await one(name,async()=>frames[name]=await web.read('frame'+web.map[n]));
   return SceneMedia.img(frames[name])
 }
 async function expose(pack,shot){
   if(shot.bytes)return shot;
   return {...shot,bytes:await web.read('shot'+pack.id+'_'+shot.start)};
 }
 async function music(pack){
   if(pack?.sound?.lazy)await one('audio'+pack.id,async()=>pack.sound=await web.read('audio'+pack.id))
 }
 FaceKit.setup(async()=>{
   const a=web?await web.read('faces'):localFeatures;
   const [im,patch]=await Promise.all([SceneMedia.img(a.features),SceneMedia.img(a.paper)]);
   return [a.index,im,patch,SceneMedia.docCanvas]
 });
 return {skin,photo,expose,music,hosted:!!web}
})();

;
/* Secondary skinning for fitted garments. The source UVs remain in the
   original cutout. Waist, crotch and the two hems have separate constraints.
   No new painted textures or changes to the source PNG are needed. */
(function(root){
 'use strict';
 const {sin,cos,atan2,abs,PI,max,min,hypot}=Math,D=PI/180;
 const clamp=(v,l,h)=>min(h,max(l,v)),unit=v=>clamp(v,0,1);
 const wrap=t=>atan2(sin(t),cos(t)),sm=v=>{v=unit(v);return v*v*(3-2*v)};
 const memo=new WeakMap();
 const rotate=(x,y,a)=>[x*cos(a)-y*sin(a),y*cos(a)+x*sin(a)];
 const ptx=(p,t)=>[p[0]-t.origin[0],p[1]-t.origin[1]];
 const measurements={
   'mira-sport':[78,43,100,93],'mira-hips':[78,43,100,93],'vika-cup':[49.5,26,49,55],
   'green-shorts':[23,9,39,41]
 };
 function calibrate(spec){
   const result={},parts=Object.fromEntries(spec.visual.parts.map(b=>[b.name,b])),bodies=Object.fromEntries(spec.parts.map(b=>[b.name,b]));
   const p=spec.points,hips=parts.pelvis,shorts=measurements[spec.id];
   if(p.hip_L&&p.hip_R&&hips&&!spec.id.startsWith('pet-')&&!spec.visual.flex.some(f=>f.kind==='skirt')){
     const [w,h]=hips.rect.slice(2),L=ptx(p.hip_L,hips),R=ptx(p.hip_R,hips);
     const modest=/^(mira-black|horns-black|violet|sova-grey|sova-castle|default-36|default-14)$/.test(spec.id);
     const [split,fork,left,right]=shorts||[clamp((L[0]+R[0])/2,w*.34,w*.66),h*.41,h*.85,h*.85];
     result.pelvis={kind:'trousers',size:[w,h],L,R,split,fork,left,right,gain:shorts?1:modest?.51:.82,styles:shorts?1:0};
   }
   const top=parts.trunk;
   if(top&&!spec.id.startsWith('pet-')){
     const [w,h]=top.rect.slice(2);
     result.trunk={kind:'shirt',size:[w,h],base:ptx(p.pelvis,top)};
     for(const side of ['L','R']){
       const k='upper_arm_'+side,t=parts[k],b=bodies[k];
       if(!t||!b)continue;
       const arm=[...b.vector],a=ptx(b.pivot,t),v=ptx(b.pivot,top);
       result[k]={kind:'sleeve',size:t.rect.slice(2),a,arm,side};
       result.trunk[side]=v;
     }
   }
   return result;
 }
 function mesh(q,tile){
   const {size:[w,h]}=q,vertices=[],tri=[];
   function grid(nx,ny,uv,flip){
     for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
       const a=uv(i/nx,j/ny);
       const n=vertices.length;vertices.push({...a,x:a.u,y:a.v});
       if(i&&j){
         const a=n-nx-2,b=a+1,c=n-1;
         if(flip)tri.push(a,c,n,a,n,b);else tri.push(a,b,n,a,n,c);
       }
     }
   }
   if(q.kind==='trousers'){
    for(const sign of [-1,1])grid(10,16,(f,t)=>{
      const k=16*t,side=sign<0?'L':'R',hem=sign<0?q.left:q.right;
      const mid=q.fork*(1-f)+h*.325*f;
      const v=k<5?k/5*mid:k<14?mid+(hem-mid)*(k-5)/9:hem+(h-hem)*(k-14)/2;
      return {u:q.split+(sign<0?-q.split:w-q.split)*f,v,side,sign,f,mid,hem}
    },sign<0);
   }else grid(10,15,(f,t)=>({u:w*f,v:h*t}),false);
   return {q,vertices,tri:new Uint16Array(tri),epoch:0,key:'',amount:0,tile};
 }
 function angles(rig,k,m){
   const theta=n=>rig.bodies[n]?rig.point(n)[2]:0;
   const base=theta(k),diff=name=>wrap(theta(name)-base);
   if(k==='pelvis')return [diff('thigh_L'),diff('thigh_R')];
   if(k==='trunk')return [diff('pelvis'),diff('upper_arm_L'),diff('upper_arm_R')];
   return [diff('trunk')];
 }
 // The top edge of each panel is sewn to the belt. Its bottom edge is
 // transported as a unit by the thigh; the inner edges meet at the fork.
 function adjust(m,angles){
  const q=m.q,[w,h]=q.size,[a,b,c]=angles;
  const magnitude=max(...angles.map(abs));
  m.amount=magnitude<.00002?0:1;
  if(!m.amount)return m;
  const key=angles.map(n=>Math.round(n*5000)).join(':');
  if(key===m.key)return m;
  m.key=key;m.epoch++;
  if(q.kind==='trousers'){
    const left=clamp(a*q.gain,-42*D,88*D),right=clamp(-b*q.gain,-42*D,88*D);
    const open=unit(max(0,(sin(left)+sin(right))*.5)),lift=unit(max(0,sin(left),sin(right)));
    const short=q.styles&&h<70&&w>85;
    const parting=(short?.485:q.styles?.302:.125)*h*open;
    const slide=(sin(right)-sin(left))*.032*w;
    const sides={};
    for(const s of [-1,1]){
      const side=s<0?'L':'R',[x,y]=q[side],r=s<0?left:right;
      const hem=s<0?q.left:q.right,span=s<0?q.split:w-q.split;
      const out=max(0,sin(r)),t=-s*r;
      const gait=sm(out/.965);
      const thin=short;
      const delta=max(0,span*(thin?.81:.77)-(hem-y))*gait;
      const outer=span*.11*gait;
      sides[side]={x,y,delta,t,outer,gait,span};
    }
    for(const z of m.vertices){
      const {u,v,side,sign:s,f,mid,hem}=z;
      const {x,y,delta,t,outer,gait,span}=sides[side];
      if(!q.styles){
        // A shallow waistband belongs to long pants. Their two legs already
        // contain the trouser print, so only put stretch into the lower band.
        const attach=sm((v/h-.275)/.69),inner=sm((1-f)*1.47);
        const scale=attach*(.48+.52*sm(f*2.05)),k=t*scale;
        const [gx,gy]=rotate(u-x,v-y,k);
        const edge=sm(f/.65);
        z.x=u+(gx+x-u)*edge+attach*((1-edge)*slide+s*span*.16*gait*f);
        z.y=v+(gy+y-v)*edge*.48+attach*(parting*inner-gait*f*h*.095);
        continue;
      }
      const belt=min(.83*mid,(short?.27:.185)*h*(1-.55*f));
      const t0=v<mid?sm((v-belt)/(mid-belt)):1;
      const dx=(1-f)*slide+f*s*outer,dy=(1-f)*parting-gait*f*h*.054;
      const width=(short?.122:.031)*gait;
      const [gx,gy]=rotate((u-x)*(1+width),max(v,hem)-y+delta,t);
      const hx=gx+x,hy=gy+y;
      // Interpolate along the fabric from the waist to the two moving hems.
      // At the inside edge both panels share the rise, even in a split.
      const ramp=unit((v-belt)/(hem-belt)),ease=ramp*ramp*(2-ramp);
      const edge=sm(f/.89)*sm(abs(t)/.8);
      const outside=()=>{
       const sag=sin(PI*ramp)*min(.17*h,max(0,hy-belt)*.15)*gait;
       z.x+=(u+(hx-u)*ease-z.x)*edge;
       z.y+=((v<belt?v:belt+(hy-belt)*ramp+sag)-z.y)*edge;
      };
      if(v<mid){z.x=u+dx*t0;z.y=v+dy*t0;outside();continue}
      const blend=min(1,(v-mid)/(hem-mid));
      const pull=sm((1-f)*1.22)*gait;
      const under=sin(blend*PI)*pull;
      z.x=u+dx+(hx-u-dx)*blend;
      z.y=mid+dy+(hy-mid-dy)*blend+under*h*.029;
      outside();
    }
  }else if(q.kind==='shirt'){
    const [px,py]=q.base;
    for(const z of m.vertices){
      const {u,v}=z;
      let x=u,y=v;
      const amount=sm((v-(py-.46*h))/(.40*h));
      if(amount>0&&a){
        const [x1,y1]=rotate(u-px,v-py,a*amount);
        x=px+x1;y=py+y1;
      }
      for(const s of [-1,1]){
        const p=s<0?q.L:q.R;if(!p)continue;
        const [sx,sy]=p,dx=u-sx,dy=v-sy;
        const f=sm((s*dx/w+.22)/.34)*(1-sm(hypot(dx,dy)/(.31*h)));
        const [x1,y1]=rotate(dx,dy,clamp(s<0?b:c,-1.9,1.9)*.24*f);
        x+=x1-dx;y+=y1-dy;
      }
      z.x=x;z.y=y;
    }
  }else{
    const [sx,sy]=q.a,[vx,vy]=q.arm,len=max(1,hypot(vx,vy));
    for(const z of m.vertices){
      const dx=z.u-sx,dy=z.v-sy,along=(dx*vx+dy*vy)/len;
      const f=sm((.54*len-along)/(.87*len))*(1-sm((hypot(dx,dy)/len-.49)/.52));
      const [x1,y1]=rotate(dx,dy,clamp(a,-2.1,2.1)*.48*f);
      z.x=sx+x1;z.y=sy+y1;
    }
  }
  return m;
 }
 function get(rig,k){
   if(k!=='pelvis'&&k!=='trunk'&&!k.startsWith('upper_arm_'))return null;
   let record=memo.get(rig);
   if(!record){
     const patterns=rig.spec.visual.garments||calibrate(rig.spec);
     record={patterns,meshes:{}};memo.set(rig,record);
   }
   const q=record.patterns[k];if(!q)return null;
   const m=record.meshes[k]??=mesh(q,rig.spec.visual.parts.find(t=>t.name===k));
   return adjust(m,angles(rig,k,m));
 }
 const ready=new WeakMap();
 // Reuse actual pixels covered by a fist, a sleeve or a pocket in the
 // other exposure of this outfit. Never change a user's loaded layer.
 function reveal(rig,id,layer,warp){
   const encoded=rig.spec.visual.supports?.patches?.[id];if(!encoded||!warp)return layer;
   const theta=n=>rig.bodies[n]?rig.point(n)[2]:0;
   const stretch=k=>abs(wrap(theta(k)-theta('trunk')));
   const moved=id.endsWith('_R')?max(stretch('upper_arm_R'),stretch('forearm_R')):
     max(stretch('upper_arm_L'),stretch('forearm_L'),stretch('upper_arm_R'),stretch('thigh_L'),stretch('thigh_R'),stretch('pelvis'));
   if(moved<.018)return layer;
   if(ready.has(layer))return ready.get(layer);
   const tile=rig.spec.visual.parts.find(t=>t.name===id),[w,h]=tile.rect.slice(2);
   if(!layer.rect&&(w!==(layer.image.naturalWidth||layer.image.width)||h!==(layer.image.naturalHeight||layer.image.height)))return layer;
   const im=warp.canvas(w,h),ctx=im.getContext('2d');
   if(layer.rect)ctx.drawImage(layer.image,...layer.rect,0,0,w,h);else ctx.drawImage(layer.image,0,0);
   const bitmap=ctx.getImageData(0,0,w,h),data=bitmap.data,raw=atob(encoded);
   for(let i=0;i<raw.length;i+=6){
     const n=4*(raw.charCodeAt(i)+256*raw.charCodeAt(i+1));
     for(let j=0;j<4;j++)data[n+j]=raw.charCodeAt(i+2+j);
   }
   ctx.putImageData(bitmap,0,0);
   const fixed={...layer,rect:null,image:im};ready.set(layer,fixed);return fixed;
 }
 // Cut off the back corners of the two crossing pieces at a bent joint.
 // Both rounded ends overlap the same socket. The far edges stay untouched.
 function articulate(ctx,rig,id,layers){
   const joints=rig.spec.visual.supports?.seams;
   if(!joints)return;
   const whole=rig.spec.extent*rig.scale*3,margin=whole*.35;
   for(const [name,j] of Object.entries(joints)){
     const proximal=name===id;
     if(!proximal&&j.parent!==id||!layers[name]?.visible||!layers[j.parent]?.visible)continue;
     if(j.end||!j.matching||!/^shin_/.test(name))continue;
     const [x,y,theta]=rig.point(name);
     const turn=abs(wrap(theta-rig.point(j.parent)[2]));
     if(turn<.06)continue;
     const part=rig.spec.parts.find(p=>p.name===id);
     const a=rig.point(id)[2]+atan2(part.vector[1],part.vector[0])+(proximal?0:PI);
     const r=j.r*rig.scale,cs=cos(a),sn=sin(a);
     const retreat=r*.93*(1-sm((turn-.06)/.46));
     const mx=x-cs*retreat,my=y-sn*retreat;
     ctx.beginPath();
     ctx.moveTo(mx-sn*margin,my+cs*margin);
     ctx.arc(mx,my,r*1.02,a+PI/2,a+PI*1.5);
     ctx.lineTo(mx+sn*margin,my-cs*margin);
     ctx.lineTo(x+cs*whole+sn*margin,y+sn*whole-cs*margin);
     ctx.lineTo(x+cs*whole-sn*margin,y+sn*whole+cs*margin);
     ctx.closePath();ctx.clip();
   }
 }
 function trim(ctx,rig,id,layers){
   if(/^(thigh|shin)_/.test(id))articulate(ctx,rig,id,layers);
   if(!id.startsWith('thigh_')||!layers.pelvis?.visible)return;
   const q=rig.spec.visual.garments?.pelvis;
   if(!q?.styles)return;
   const side=id.slice(-1),[x,y,angle]=rig.point(id),s=rig.scale;
   const turn=wrap(angle-rig.point('pelvis')[2])*(side==='L'?1:-1);
   const amount=sm((turn-.016)/.685);
   if(!amount)return;
   const [vx,vy]=rig.spec.parts.find(b=>b.name===id).vector;
   const a=angle+atan2(vy,vx),C=cos(a),S=sin(a),L=rig.spec.extent*s;
   const [w,h]=q.size;
   const k=side==='L'?q.left:q.right;
   const span=side==='L'?q.split:w-q.split;
   const gait=sm(max(0,sin(turn))/.965);
   const reach=k-q[side][1],seam=reach+max(0,span*.77-reach)*gait;
   const from=(-span*.76*(1-amount)+seam*.67*amount)*s;
   const p=(a,b)=>[x+C*a-S*b,y+S*a+C*b];
   ctx.beginPath();ctx.moveTo(...p(from,-L));ctx.lineTo(...p(L,-L));ctx.lineTo(...p(L,L));ctx.lineTo(...p(from,L));ctx.closePath();ctx.clip();
 }
 function sockets(ctx,rig,id,layers,order,over){
   const joints=rig.spec.visual.supports?.seams;
   if(!joints)return;
   for(const name in joints){
     const j=joints[name],parent=j.parent;
     if((name!==id&&parent!==id)||!layers[name]?.visible||!layers[parent]?.visible)continue;
     const a=order.indexOf(name),b=order.indexOf(parent);
     if(a<0||b<0||id!==((a>b)===over?name:parent))continue;
     const [x,y,q]=rig.point(name),p=rig.point(parent)[2];
     const changed=abs(wrap(q-p));
     const hidden=j.end&&abs(wrap(p-rig.point(j.parent.startsWith('shin')?'pelvis':'trunk')[2]))>.01;
     if(!hidden&&changed<.009)continue;
     const s=rig.scale,r=j.r*s,l=j.line*s;
     if(j.end&&name.startsWith('hand')&&changed<.05&&rig.spec.id!=='mira-hips')continue;
     if(!over){
       ctx.save();ctx.translate(x,y);
       const tailored=/^(mira-sport|mira-hips|vika-cup)$/.test(rig.spec.id);
       if(tailored&&j.matching&&l&&(!j.end||name.startsWith('hand'))){
         const dir=k=>{const v=rig.spec.parts.find(part=>part.name===k).vector;return atan2(v[1],v[0])};
         const from=p+dir(j.parent),to=q+dir(name);
         const reach=j.end?.33:rig.spec.id==='vika-cup'&&name.startsWith('fore')?.87:.69;
         const radius=r*(name.startsWith('fore')?.925:name.startsWith('hand')?.87:.994);
         ctx.lineJoin='round';ctx.lineCap='round';
         ctx.beginPath();
         ctx.moveTo(-r*reach*cos(from),-r*reach*sin(from));
         ctx.lineTo(0,0);ctx.lineTo(r*reach*cos(to),r*reach*sin(to));
         ctx.strokeStyle='rgb('+j.ink.join(',')+')';ctx.lineWidth=2*radius;ctx.stroke();
         ctx.strokeStyle='rgb('+j.fill.join(',')+')';ctx.lineWidth=2*(radius-l*.83);ctx.stroke();
       }else{
         ctx.beginPath();ctx.arc(0,0,r*(j.end?.56:!j.matching?.67:.94),0,2*PI);ctx.fillStyle='rgb('+j.fill.join(',')+')';ctx.fill();
       }
       ctx.restore();
       continue;
     }
     if(!j.matching||!l||changed<.025||j.end)continue;
     const dir=k=>{const v=rig.spec.parts.find(b=>b.name===k).vector;return atan2(v[1],v[0])};
     const from=p+dir(parent),to=q+dir(name),angle=wrap(to-from);
     const edge=from-(angle>=0?PI*.5:-PI*.5),radius=r-l*.48;
     ctx.save();ctx.translate(x,y);ctx.lineWidth=l;ctx.lineCap='round';ctx.lineJoin='round';
     ctx.globalAlpha*=sm(changed/.255)*sm(abs(angle)/.3);
     ctx.strokeStyle='rgb('+j.ink.join(',')+')';
     const join=name.startsWith('shin')?.415:.17;
     ctx.beginPath();
     ctx.moveTo(radius*cos(edge)-r*join*cos(from),radius*sin(edge)-r*join*sin(from));
     ctx.arc(0,0,radius,edge,edge+angle,angle<0);
     ctx.lineTo(radius*cos(edge+angle)+r*join*cos(to),radius*sin(edge+angle)+r*join*sin(to));
     ctx.stroke();ctx.restore();
   }
 }
 const api={calibrate,mesh,adjust,get,reveal,trim,sockets};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Wardrobe=api;
})(globalThis);

;
/* Rigid 2D sprite bindings. p,q are normalized in the individual texture.
 * Supports standalone PNGs or a single atlas. Coordinates in world pixels. */
(function(root){
 'use strict';
 function sockets(p){
   if(p.shape==='hips')return [[0,0],[p.length/2,0]];
   return [[0,0],p.vector];
 }
 function defaults(p){
   const pair=p.shape==='circle'?[.5,.94,.5,.5]:p.shape==='hips'?[.5,.5,.92,.5]:[.5,.1,.5,.9];
   return {p:pair.slice(0,2),q:pair.slice(2),gain:1,turn:0,flip:false};
 }
 function transform(rig,part,sprite){
   const {image,fit,rect}=sprite,[x,y,theta]=rig.point(part.name);
   const width=rect?rect[2]:(image.naturalWidth||image.width),height=rect?rect[3]:(image.naturalHeight||image.height);
   const px=fit.p[0]*width,py=fit.p[1]*height;
   const qx=fit.q[0]*width,qy=fit.q[1]*height;
   const mirror=fit.flip?-1:1,ux=(qx-px)*mirror,uy=qy-py;
   const [,target]=sockets(part),[vx,vy]=target;
   const size=Math.hypot(vx,vy)*rig.scale*fit.gain/Math.max(.1,Math.hypot(ux,uy));
   const rot=theta+Math.atan2(vy,vx)-Math.atan2(uy,ux)+fit.turn*Math.PI/180;
   const c=Math.cos(rot)*size,s=Math.sin(rot)*size;
   return [c*mirror,s*mirror,-s,c,x-c*mirror*px+s*py,y-s*mirror*px-c*py];
 }
 function atlasLayers(spec,image){
   return Object.fromEntries(spec.visual.parts.map(p=>[p.name,{image,rect:p.rect,visible:p.visible,fit:p.fit}]));
 }
 // Optional, damped secondary rotation around a source-space attachment.
 function motion(rig,dt,states){
   for(const l of rig.spec.visual.extras){
     if(!l.dynamic)continue;
     const b=rig.bodies[l.bone],s=states[l.id]??={angle:0,speed:0};
     if(rig.held){s.angle=s.speed=0;continue}
     const v=b.getLinearVelocity(),sign=l.id.endsWith('_L')?-1:1;
     const wanted=Math.tanh((-b.getAngularVelocity()*.12-v.x*.15+v.y*.072*sign))*l.dynamic;
     s.speed+=((wanted-s.angle)*86-s.speed*10)*dt;
     s.angle+=s.speed*dt;
   }
   return states;
 }
 function draw(ctx,rig,layers,order=rig.spec.visual.drawOrder,states={}){
   const face=rig.face&&(root.FaceKit||(typeof require==='function'?require('./faces.js'):null));
   if(face)layers=face.editable(rig,layers,states.celView);
   const clothes=root.Wardrobe||(typeof require==='function'?require('./wardrobe.js'):null);
   const warp=states.warp||root.RigWarp||(typeof require==='function'?require('./warp.js'):null);
   const index=new Map(rig.spec.parts.map(p=>[p.name,p]));
   const extras=rig.spec.visual?.extras||[];
   for(const id of order){
     let layer=layers[id];
     if(!layer||!layer.visible)continue;
     const extra=extras.find(e=>e.id===id),part=index.get(extra?.bone||id);
     if(!part)continue;
     const m=transform(rig,part,layer);
     clothes?.sockets(ctx,rig,id,layers,order,false);
     layer=clothes?.reveal(rig,id,layer,warp)||layer;
     ctx.save();
     clothes?.trim(ctx,rig,id,layers);
     if(extra&&states[id]?.angle){
       const [x,y,a]=rig.point(part.name);
       const u=(extra.pivot[0]-part.pivot[0])*rig.scale,v=(extra.pivot[1]-part.pivot[1])*rig.scale;
       const X=x+u*Math.cos(a)-v*Math.sin(a),Y=y+u*Math.sin(a)+v*Math.cos(a);
       ctx.translate(X,Y);ctx.rotate(states[id].angle);ctx.translate(-X,-Y);
     }
     ctx.transform(...m);
     const net=states.fabric?.byId[id]||clothes?.get(rig,id);
     if(!(net&&warp?.draw(ctx,layer,net))){
       if(layer.rect)ctx.drawImage(layer.image,...layer.rect,0,0,layer.rect[2],layer.rect[3]);
       else ctx.drawImage(layer.image,0,0);
     }
     ctx.restore();
     clothes?.sockets(ctx,rig,id,layers,order,true);
     if(face&&(id==='hair'||id==='head'&&!layers.hair?.visible))face.brows(ctx,rig,states.celView);
   }
 }
 const api={sockets,defaults,transform,atlasLayers,motion,draw};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.RigSprites=api;
})(globalThis);

;
'use strict';
const initialOrder=['upper_arm_R','forearm_R','hand_R','thigh_R','shin_R','foot_R','thigh_L','shin_L','foot_L','pelvis','trunk','upper_arm_L','forearm_L','hand_L','head'];
let layers=Object.create(null),order=initialOrder.slice(),showBones=false,activePoint='p',edBox=null,editToken=0;
const extraInfo=id=>puppet.spec.visual.extras.find(e=>e.id===id);
const byName=id=>puppet.spec.parts.find(p=>p.name===(extraInfo(id)?.bone||id));
const human=id=>(partsRU[id.replace(/_[LR]$/,'')]||id)+(id.endsWith('_L')?' слева':id.endsWith('_R')?' справа':'');
const slot=()=>$('slot').value,layer=()=>layers[slot()];
const mainKeys=['head','trunk','pelvis','upper_arm_L','forearm_L','hand_L','upper_arm_R','forearm_R','hand_R','thigh_L','shin_L','foot_L','thigh_R','shin_R','foot_R'];
let keys=mainKeys.slice(),mapKey=new Map();
const note=s=>$('feedback').textContent=s;
const contentCount=()=>Object.keys(layers).length;
function setBones(flag){showBones=flag;$('bones').setAttribute('aria-pressed',String(flag));$('geo').setAttribute('aria-pressed',String(flag&&colliders))}
function renderSkin(ctx){RigSprites.draw(ctx,puppet,layers,order,springs)}
function paintPreview(){
 const el=$('preview'),c=el.getContext('2d'),item=layer();
 const w=el.width,h=el.height;
 c.clearRect(0,0,w,h);edBox=null;
 if(!item)return;
 const {image:i,fit:f}=item;
 const ratio=Math.min((w-68)/i.naturalWidth,(h-68)/i.naturalHeight);
 const dw=i.naturalWidth*ratio,dh=i.naturalHeight*ratio;
 edBox={x:(w-dw)/2,y:(h-dh)/2,w:dw,h:dh};
 c.drawImage(i,edBox.x,edBox.y,dw,dh);
 const xy=key=>[edBox.x+dw*f[key][0],edBox.y+dh*f[key][1]];
 c.beginPath();c.moveTo(...xy('p'));c.lineTo(...xy('q'));c.lineWidth=4;c.strokeStyle='#fbf3de';c.setLineDash([9,6]);c.stroke();c.setLineDash([]);
 for(const key of ['p','q']){
  const [x,y]=xy(key);c.beginPath();c.arc(x,y,activePoint===key?20:16,0,Math.PI*2);
  c.fillStyle=key==='p'?'#98f1d7':'#f8c18d';c.fill();c.strokeStyle='#101528';c.lineWidth=4;c.stroke();
  c.textAlign='center';c.textBaseline='middle';c.font='bold 22px Arial';c.fillStyle='#111523';c.fillText(key==='p'?'1':'2',x,y+1);
 }
}
function updatePanel(){
 let curr=slot();if(!keys.includes(curr))curr='head';
 $('slot').replaceChildren(...keys.map(id=>new Option((layers[id]?'✓ ':'')+human(id),id)));
 $('slot').value=curr;
 const item=layer();$('counter').textContent=contentCount()+' / '+keys.length;
 $('clearOne').disabled=!item;$('exportSkin').disabled=!contentCount();
 $('exportPng').disabled=!Object.values(layers).some(i=>i.visible);
 $('layerEdit').hidden=!item;$('empty').hidden=!!item;
 $('expected').textContent=curr+'.png';
 $('up').disabled=order.indexOf(curr)===order.length-1;
 $('down').disabled=order.indexOf(curr)===0;
 $('stack').textContent='Слой '+(order.indexOf(curr)+1)+' из '+keys.length;
 if(item){
   $('currentFile').textContent=item.name===curr+'.png'?'':item.name;
   $('visible').checked=item.visible;$('mirror').checked=item.fit.flip;
   $('gain').value=item.fit.gain*100;$('turn').value=item.fit.turn;
   $('sizeVal').textContent=Math.round(item.fit.gain*100)+'%';$('angleVal').textContent=item.fit.turn+'°';
   $('point1').setAttribute('aria-pressed',String(activePoint==='p'));
   $('point2').setAttribute('aria-pressed',String(activePoint==='q'));
   $('hint').textContent=extraInfo(curr)?'Крепление к звену «'+human(byName(curr).name)+'»':curr==='head'?'1 — шея, 2 — центр головы':curr==='pelvis'?'1 — центр таза, 2 — правый край':'1 — начало звена, 2 — конец звена';
 }
 $('downloadPart').disabled=!item;
 paintPreview();
}
function readFile(f){
 return new Promise((resolve,reject)=>{
   const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('Ошибка чтения'));r.readAsDataURL(f)
 });
}
async function loadItem(id,name,src,fit,visible=true){
 if(typeof src!=='string'||!src.startsWith('data:image/png;base64,iVBORw0KGgo')||src.length>32*1024*1024)throw Error('Нужен PNG до 24 МБ');
 const i=new Image();i.src=src;await i.decode();
 if(i.naturalHeight*i.naturalWidth>20e6)throw Error('Слишком большое изображение');
 if(!fit)fit=RigSprites.defaults(byName(id));
 const pointOK=v=>Array.isArray(v)&&v.length===2&&v.every(n=>Number.isFinite(n)&&n>=0&&n<=1);
 if(!pointOK(fit.p)||!pointOK(fit.q)||fit.gain<.2||fit.gain>3||!Number.isFinite(fit.gain)||!Number.isFinite(fit.turn)||Math.abs(fit.turn)>180||typeof fit.flip!=='boolean'||Math.hypot((fit.p[0]-fit.q[0])*i.width,(fit.p[1]-fit.q[1])*i.height)<1)throw Error('Проверьте координаты креплений');
 return {name:String(name),src,image:i,fit,visible:!!visible};
}
async function importPNG(files,direct=false){
 const requested=slot(),token=++editToken;
 try{
  const source=Array.from(files);
  if(!source.length)return;
  if(source.length>keys.length)throw Error('Слишком много деталей для этой модели.');
  const batch=Object.create(null),skipped=[];
  for(const f of source){
   const id=direct?requested:mapKey.get(f.name.toLowerCase().replace(/\.png$/,''));
   if(!id){skipped.push(f.name);continue}
   if(batch[id])throw Error('Повторное имя '+id);
   if(f.size>24*1024*1024)throw Error('Слишком большой файл '+f.name);
   const data=await readFile(f);
   const original=skins[idx].layers[id];batch[id]=await loadItem(id,f.name,data,original?.src===data?structuredClone(original.fit):null);
  }
  if(token!==editToken)return;
  const ids=Object.keys(batch);
  if(!ids.length)throw Error('Имена не совпали. Для одной детали выберите звено и нажмите «Выбрать PNG».');
  Object.assign(layers,batch);$('slot').value=ids[0];activePoint='p';
  if(contentCount()===keys.length)setBones(false);
  updatePanel();
  note('Загружено деталей — '+ids.length+'.'+(skipped.length?' Пропущено — '+skipped.length+'.':''));
 }catch(e){if(token===editToken)note(e.message)}
}
function saveAs(url,file){
 const link=document.createElement('a');link.download=file;link.href=url;link.click();
 if(url.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(url),5000);
}
function exportSkin(){
 const edited=Object.fromEntries(Object.entries(layers).map(([id,{image,...other}])=>[id,other]));
 const data=JSON.stringify({format:'rig-skin-v2',pose:puppet.spec.id,order,layers:edited,extras:puppet.spec.visual.extras});
 saveAs(URL.createObjectURL(new Blob([data],{type:'application/json'})),puppet.spec.id+'.skin.json');
}
async function decodeSkin(obj,spec){
 const allowed=spec.visual.drawOrder;
 if(!['rig-skin-v1','rig-skin-v2'].includes(obj.format)||!Array.isArray(obj.order)||new Set(obj.order).size!==obj.order.length||!obj.order.every(id=>allowed.includes(id))||!spec.parts.every(p=>obj.order.includes(p.name)))throw Error('Нужен файл .skin.json для этой модели.');
 const batch=Object.create(null);
 await Promise.all(Object.entries(obj.layers).map(async ([id,it])=>{
   if(!allowed.includes(id))throw Error('Неизвестное звено');
   batch[id]=await loadItem(id,it.name,it.src,structuredClone(it.fit),it.visible);
 }));
 return {layers:batch,order:obj.order.concat(allowed.filter(id=>!obj.order.includes(id)))};
}
async function restoreSkin(file){
 const token=++editToken;
 try{
  const obj=JSON.parse(await file.text());
  const n=models.findIndex(p=>p.id===obj.pose);
  if(n<0)throw Error('Модель этого файла отсутствует в библиотеке.');
  if(token!==editToken)return;
  await choose(n,obj);
  note('Набор восстановлен.');
 }catch(e){if(token===editToken||token+1===editToken)note(e.message)}
}
function exportPNG(){
 const tmp=document.createElement('canvas');tmp.width=canvas.width;tmp.height=canvas.height;
 const c=tmp.getContext('2d');c.scale(2,2);renderSkin(c);
 tmp.toBlob(blob=>saveAs(URL.createObjectURL(blob),puppet.spec.id+'-pose.png'),'image/png');
}
function attachUI(){
 const read=(id,cb)=>{$(id).onchange=e=>{const files=Array.from(e.target.files);e.target.value='';if(files.length)cb(files)}};
 read('fileOne',fs=>importPNG(fs,true));read('fileMany',fs=>importPNG(fs));read('fileSkin',fs=>restoreSkin(fs[0]));
 for(const [id,input] of [['loadOne','fileOne'],['loadMany','fileMany'],['loadSkin','fileSkin']])$(id).onclick=()=>$(input).click();
 $('slot').onchange=()=>{activePoint='p';note('');updatePanel()};
 $('bones').onclick=()=>{setBones(!showBones);dirty++;state()};
 $('downloadPart').onclick=()=>{if(layer())saveAs(layer().src,slot()+'.png')};
 $('original').onclick=()=>choose(idx);
 $('exportSkin').onclick=exportSkin;$('exportPng').onclick=exportPNG;
 $('point1').onclick=()=>{activePoint='p';updatePanel()};
 $('point2').onclick=()=>{activePoint='q';updatePanel()};
 $('preview').onpointerdown=e=>{
  if(!layer()||!edBox)return;
  const el=$('preview'),box=el.getBoundingClientRect();
  const a=((e.clientX-box.left)*el.width/box.width-edBox.x)/edBox.w,b=((e.clientY-box.top)*el.height/box.height-edBox.y)/edBox.h;
  if(a<0||a>1||b<0||b>1)return;
  const other=activePoint==='p'?'q':'p',q=layer().fit[other];
  if(Math.hypot((q[0]-a)*edBox.w,(q[1]-b)*edBox.h)<6){note('Выберите две разные точки.');return}
  layer().fit[activePoint]=[a,b];activePoint=other;note('');updatePanel();
 };
 $('gain').oninput=()=>{layer().fit.gain=+$('gain').value/100;$('sizeVal').textContent=$('gain').value+'%'};
 $('turn').oninput=()=>{layer().fit.turn=+$('turn').value;$('angleVal').textContent=$('turn').value+'°'};
 $('visible').onchange=()=>{layer().visible=$('visible').checked;updatePanel()};
 $('mirror').onchange=()=>{layer().fit.flip=$('mirror').checked};
 $('clearOne').onclick=()=>{delete layers[slot()];setBones(true);updatePanel();note('Деталь снята со звена.')};
 $('fitReset').onclick=()=>{layer().fit=structuredClone(skins[idx].layers[slot()]?.fit||RigSprites.defaults(byName(slot())));activePoint='p';updatePanel()};
 const reorder=dir=>{let j=order.indexOf(slot());if(j+dir<0||j+dir>=order.length)return;[order[j],order[j+dir]]=[order[j+dir],order[j]];updatePanel()};
 $('up').onclick=()=>reorder(1);$('down').onclick=()=>reorder(-1);
 setBones(false);updatePanel();
}

;
/* PNG / APNG and ZIP (stored) writers. No external tools or network requests.
   Each animation export uses an independent fixed-step scene so that the
   output is independent of display refresh rate and UI interactions. */
(function(root){
 'use strict';
 const text=s=>new TextEncoder().encode(s);
 const table=Uint32Array.from({length:256},(_,i)=>{
   let v=i;for(let k=0;k<8;k++)v=(v&1)?0xedb88320^(v>>>1):v>>>1;
   return v>>>0;
 });
 function crc32(bytes){
  let v=0xffffffff;
  for(let i=0;i<bytes.length;i++)v=table[(v^bytes[i])&255]^(v>>>8);
  return (v^0xffffffff)>>>0
 }
 function combine(...arrays){
   const out=new Uint8Array(arrays.reduce((n,a)=>n+a.length,0));
   let i=0;for(const a of arrays){out.set(a,i);i+=a.length}return out
 }
 const be=n=>new Uint8Array([n>>>24,n>>>16&255,n>>>8&255,n&255]);
 const u16=n=>new Uint8Array([n&255,n>>>8&255]);
 const u32=n=>new Uint8Array([n&255,n>>>8&255,n>>>16&255,n>>>24]);
 function pngChunk(type,data=new Uint8Array()){
   const content=combine(text(type),data);
   return combine(be(data.length),content,be(crc32(content)));
 }
 function apng(total,fps,loop){
  const blocks=[];let seq=0,header;
  function add(data){
   const view=new DataView(data.buffer,data.byteOffset,data.byteLength);
   const chunks=[];
   for(let offset=8;offset+12<=data.length;){
    const n=view.getUint32(offset),type=String.fromCharCode(...data.subarray(offset+4,offset+8));
    if(type==='IHDR'){
      const h=data.slice(offset+8,offset+8+n);
      if(!header){
       header=h;
       blocks.push(data.slice(0,offset+n+12),pngChunk('acTL',combine(be(total),be(loop?0:1))));
      }else if(h.some((x,k)=>header[k]!==x))throw Error('Кадры должны иметь одинаковое разрешение');
    }else if(type==='IDAT')chunks.push(data.subarray(offset+8,offset+8+n));
    offset+=n+12;
   }
   if(!header||!chunks.length)throw Error('Не удалось подготовить PNG');
   const start=seq===0;
   blocks.push(pngChunk('fcTL',combine(be(seq++),header.slice(0,8),be(0),be(0),new Uint8Array([0,1,0,fps,0,0]))));
   for(const c of chunks)blocks.push(start?pngChunk('IDAT',c):pngChunk('fdAT',combine(be(seq++),c)));
  }
  return {add,finish(){return new Blob([...blocks,pngChunk('IEND')],{type:'image/png'})}}
 }
 function zip(){
  const blocks=[],entries=[];let offset=0;
  function add(name,data){
   const title=text(name),common=combine(u16(20),u16(2048),u16(0),u16(0),u16(33),u32(crc32(data)),u32(data.length),u32(data.length),u16(title.length),u16(0));
   const head=combine(u32(0x04034b50),common,title);
   entries.push(combine(u32(0x02014b50),u16(20),common,u16(0),u16(0),u16(0),u32(0),u32(offset),title));
   blocks.push(head,data);offset+=head.length+data.length;
   if(offset>0xfffe0000||entries.length>=65535)throw Error('Размер превышает предел ZIP. Разделите анимацию или уменьшите частоту.');
  }
  function finish(){
    const n=entries.length,len=entries.reduce((s,b)=>s+b.length,0);
    const end=combine(u32(0x06054b50),u16(0),u16(0),u16(n),u16(n),u32(len),u32(offset),u16(0));
    return new Blob([...blocks,...entries,end],{type:'application/zip'});
  }
  return {add,finish};
 }
 async function render({clip,rig,box,layers,order,type,fps,settings,signal,progress}){
   const world=new planck.World(planck.Vec2(0,0)),actor=createRig(planck,world,rig.spec,box);
   const cloth=Fabric.create(actor),drawState={fabric:cloth,warp:RigWarp};
   const c=document.createElement('canvas');c.width=920;c.height=650;
   const g=c.getContext('2d');g.imageSmoothingQuality='high';
   const dt=1/120,duration=Pose.duration(clip),n=Math.max(2,Math.round(duration*fps)+(clip.loop?0:1));
   const encode=type==='zip'?zip():apng(n,fps,clip.loop);
   const stride=120/fps;
   const t=i=>duration*i/(clip.loop?n:n-1);
   if(type==='zip'){
    encode.add('animation.json',text(JSON.stringify(clip,null,2)));
    encode.add('frames.json',text(JSON.stringify({fps,width:c.width,height:c.height,loop:clip.loop,frames:Array.from({length:n},(_,i)=>({file:'png/'+String(i).padStart(5,'0')+'.png',time:t(i)}))},null,2)));
   }
   function frame(sec,update=true){
    const p=Pose.at(clip,sec).pose;Pose.apply(actor,p);
    if(update&&settings.strength>0)cloth.step(dt,{...settings,pins:p.pins});
   }
   function cancel(){
    if(signal.aborted)throw Error('Экспорт отменён');
   }
   try{
    const pre=clip.loop?Math.min(144,Math.floor(duration/dt)):42;
    const start=clip.loop?duration-pre*dt:0;
    frame(start,false);cloth.reset();
    if(settings.strength>0)for(let j=0;j<pre;j++){
     cancel();frame(clip.loop?start+(j+1)*dt:0);
     if(j%35===34)await new Promise(done=>setTimeout(done,0));
    }
    for(let i=0;i<n;i++){
     cancel();
     if(i===0)frame(0,false);
     else for(let j=1;j<=stride;j++)frame(t(i-1+j/stride));
     g.clearRect(0,0,c.width,c.height);
     RigSprites.draw(g,actor,layers,order,settings.strength>0?drawState:{});
     const blob=await new Promise(r=>c.toBlob(r,'image/png'));
     if(!blob)throw Error('Не удалось записать кадр');
     const data=new Uint8Array(await blob.arrayBuffer());
     if(type==='zip')encode.add('png/'+String(i).padStart(5,'0')+'.png',data);else encode.add(data);
     progress(i+1,n);
    }
    cancel();return encode.finish();
   }finally{actor.destroy()}
 }
 // Canvas premultiplies translucent edge pixels. A downloadable cutout is
 // assembled from the PNG byte stream, preserving the decoded RGB triplet
 // even where a contour has a very low alpha. All pieces of a row come
 // from the same frame, so overlapping fragments share their colour.
 let rawAtlas=null;
 async function readAtlas(src){
   const png=SceneMedia.b64(src.slice(src.indexOf(',')+1)),view=new DataView(png.buffer,png.byteOffset,png.byteLength);
   const width=view.getUint32(16),height=view.getUint32(20),stride=width*4,data=[];
   if(png[24]!==8||png[25]!==6||png[28]!==0)throw Error('Неизвестный формат атласа.');
   for(let i=8;i<png.length;){
      const n=view.getUint32(i);
      if(view.getUint32(i+4)===0x49444154)data.push(png.subarray(i+8,i+8+n));
      i+=12+n
   }
   const raw=await SceneMedia.expand(combine(...data));
   if(raw.length!==height*(stride+1))throw Error('Размер атласа не совпал.');
   const out=new Uint8Array(height*stride);
   for(let y=0,r=0,p=0;y<height;y++){
     const f=raw[r++];
     if(f>4)throw Error('Неизвестный фильтр PNG.');
     for(let i=0;i<stride;i++,r++,p++){
       const a=i<4?0:out[p-4],b=y?out[p-stride]:0,c=i<4||!y?0:out[p-stride-4];
       let k=0;
       if(f===1)k=a;else if(f===2)k=b;else if(f===3)k=(a+b)>>1;
       else if(f===4){
         const pa=Math.abs(b-c),pb=Math.abs(a-c),pc=Math.abs(a+b-c-c);
         k=pa<=pb&&pa<=pc?a:pb<=pc?b:c
       }
       out[p]=raw[r]+k
     }
   }
   return {src,out,width}
 }
 async function cropRGBA(src,parts){
    if(!rawAtlas||rawAtlas.src!==src)rawAtlas={src,content:readAtlas(src)};
    const {out,width}=await rawAtlas.content;
    const l=Math.min(...parts.map(p=>p.xy[0])),t=Math.min(...parts.map(p=>p.xy[1]));
    const w=Math.max(...parts.map(p=>p.xy[0]+p.rect[2]))-l,h=Math.max(...parts.map(p=>p.xy[1]+p.rect[3]))-t;
    const bytes=new Uint8Array(h*(4*w+1));
    for(const {xy:[x,y],rect:[u,v,r,b]}of parts){
      for(let j=0;j<b;j++)for(let i=0;i<r;i++){
        const a=((v+j)*width+u+i)*4,d=(y+j-t)*(w*4+1)+(x+i-l)*4+1;
        if(bytes[d+3]<out[a+3])bytes.set(out.subarray(a,a+4),d)
      }
    }
    const deflate=new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'));
    const payload=new Uint8Array(await new Response(deflate).arrayBuffer());
    return new Blob([new Uint8Array([137,80,78,71,13,10,26,10]),pngChunk('IHDR',combine(be(w),be(h),new Uint8Array([8,6,0,0,0]))),pngChunk('IDAT',payload),pngChunk('IEND')],{type:'image/png'})
 }

 const api={render,zip,apng,crc32,cropRGBA};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Sequence=api;
})(globalThis);

;
/* Offline pose editor. The dynamic world is stopped in pose mode.
   Only the secondary mesh is stepped. Restore from a clip or JSON pose. */
const editor=(()=>{
 'use strict';
 let pose=null,rest=null,clip=null,which=-1,playing=false,clock=0,limit=true,selected='trunk';
 let drag=null,newSlider=false,handles=true,trace=false,changed=0,controller=null,origin='',wasEditing=false;
 const undo=[],redo=[],memory=new Map(),d=180/Math.PI;
 const num=n=>Number(n).toFixed(2).replace('.',',');
 const label=s=>{$('clipStatus').textContent=s};
 const key=()=>clip?.keys[which];
 const joint=()=>puppet.spec.parts.find(b=>b.name===selected);
 const duration=()=>Pose.duration(clip);
 const when=i=>clip.keys.slice(0,Math.max(i,0)).reduce((s,k)=>s+k.dt,0);
 const storeKey=id=>'cova.poses.3.'+id;
 function snapshot(){return JSON.stringify({pose,clip,which,clock})}
 function persist(){
  memory.set(origin,snapshot());
  try{localStorage.setItem(storeKey(origin),memory.get(origin))}catch{}
 }
 function record(v=snapshot()){
  if(v!==undo[undo.length-1]){undo.push(v);if(undo.length>85)undo.shift()}
  redo.length=0;historyButtons();
 }
 function historyButtons(){
  $('undo').disabled=!undo.length;$('redo').disabled=!redo.length;
  $('unpin').hidden=!pose?.pins?.length;
  $('pinCount').textContent=pose?.pins?.length||'';
 }
 function revive(data){
  const x=JSON.parse(data);
  const c=x.clip?.keys?.length?Pose.read(x.clip,puppet.spec):{...clip,keys:[]};
  const p=Pose.checked(x.pose,puppet.spec);
  clip=c;pose=p;which=Math.max(-1,Math.min(c.keys.length-1,x.which|0));clock=Math.max(0,Math.min(+x.clock||0,duration()));
 }
 function history(from,to){
  if(!from.length)return;
  stop();to.push(snapshot());revive(from.pop());apply(true);panel();persist();
 }
 function usedFace(id){
  try{return (memory.get(id)||localStorage.getItem(storeKey(id))||'').includes('"face":')}catch{return false}
 }
 function init(){
  stop();origin=puppet.spec.id;drag=null;newSlider=false;wasEditing=false;selected='trunk';
  undo.length=redo.length=0;
  rest=Pose.capture(puppet);pose=Pose.copy(rest);
  clip={format:'cova-animation-v1',id:origin,loop:true,keys:[]};
  clock=0;which=-1;
  try{
   const v=memory.get(origin)||localStorage.getItem(storeKey(origin));
   if(v){revive(v);wasEditing=true}
  }catch{}
  $('joint').replaceChildren(...puppet.spec.parts.map(p=>new Option(human(p.name),p.name)));
  $('bakeBox').hidden=true;label('');
  panel();
 }
 function apply(reset=false){
  Pose.apply(puppet,pose);
  if(reset){cloth.reset();studioStage.follow(true)}else cloth.wake();
  changed++;
 }
 function enter(previous,init=false){
  stop();
  if(!init&&previous==='rig'&&!puppet.held){
   if(wasEditing)record();
   pose=Pose.capture(puppet);wasEditing=true;
   label('Положение зафиксировано. Можно добавить кадр.');
  }else if(!wasEditing)pose=Pose.copy(rest);
  wasEditing=true;apply(init);panel();persist();
 }
 function leave(){
  if(drag)finish();
  stop();persist();
 }
 function reset(){
  if(!pose)return;
  stop();record();pose=FaceKit.update(Pose.copy(rest),pose.face);apply(true);panel();persist();
 }
 // Render pins in the contact sheet and onion skin. The off-screen
 // reference has no world or forces and cannot disturb the live pose.
 const previews=new WeakMap();
 function drawReference(g,k){
   const sk=Pose.skeleton(puppet,k.pose);
   const ref={face:k.pose.face,scale:puppet.scale,spec:puppet.spec,bodies:puppet.bodies,point:id=>sk[id]};
   let graph=null;
   if(strength&&k.pose.pins?.length){
     const stamp=JSON.stringify([k.pose.pins,strength,world.getGravity().y]);
     let cache=previews.get(k.pose);
     if(!cache||cache.stamp!==stamp){
       const wanted=new Set(k.pose.pins.map(q=>q.id));
       const only=ref.spec.visual.flex.filter(f=>wanted.has(f.id));
       const sub={...ref,spec:{...ref.spec,visual:{...ref.spec.visual,flex:only}}};
       graph=Fabric.create(sub);
       const params={...clothSettings(),pins:k.pose.pins};
       for(let i=0;i<48;i++)graph.step(1/120,params);
       // Cache deformed coordinates only. Do not keep the live rig,
       // constraints or a second texture atlas alive.
       cache={stamp,byId:Object.fromEntries(graph.list.map(m=>[m.f.id,{
         amount:m.amount,vertices:m.vertices.map(({u,v,x,y})=>({u,v,x,y})),
         tri:m.tri,tile:m.tile,epoch:m.epoch
       }]))};
       previews.set(k.pose,cache);
     }
     graph=cache;
   }
   RigSprites.draw(g,ref,layers,order,graph?{fabric:graph,warp:RigWarp}:{});
 }
 const previewKey=new WeakMap();
 let observed=null;
 function renderThumb(rect,k){
  rect.width=232;rect.height=164;
  const g=rect.getContext('2d');
  g.scale(232/920,164/650);g.imageSmoothingQuality='high';
  drawReference(g,k);
 }
 function captureFrame(k){
   const rect=document.createElement('canvas');
   if(observed){rect.width=16;rect.height=11;previewKey.set(rect,k);observed.observe(rect)}
   else renderThumb(rect,k);
   return rect
 }
 function markKeys(){
  const at=Pose.at(clip,clock),buttons=$('keys').children;
  for(let i=0;i<buttons.length;i++){
   const f=buttons[i];
   const chosen=String(which===i);
   if(f.getAttribute('aria-pressed')!==chosen)f.setAttribute('aria-pressed',chosen);
   const active=String(!!at&&at.index===i);
   if(f.dataset.playhead!==active)f.dataset.playhead=active;
  }
 }
 function timeline(){
  $('time').textContent=num(clock)+' / '+num(duration())+' с';
  $('scrub').max=String(duration());$('scrub').value=String(clock);
  if(globalThis.tact){if($('play').dataset.icon!==(playing?'pause':'play'))tact.label('play',playing?'pause':'play',playing?'Пауза':'Пуск · Пробел')}
  else $('play').textContent=playing?'Ⅱ  Пауза':'▶  Пуск';
  markKeys();
 }
 function adjust(){
  const b=joint();if(!b)return;
  $('joint').value=selected;$('limits').checked=limit;
  const [lo,hi]=Pose.bounds(b,limit);
  $('jointAngle').min=String(Math.round(lo*d));$('jointAngle').max=String(Math.round(hi*d));
  $('otherBend').hidden=!Pose.chain(puppet.spec,selected);
  const angle=pose.angles[selected]*d;
  $('jointAngle').value=angle;$('jointValue').textContent=(Math.round(angle*2)/2).toString().replace('.',',')+'°';
  historyButtons();
  $('precision').classList.toggle('edited',Math.abs(angle)>.01);
 }
 function panel(){
  adjust();$('loop').checked=clip.loop;
  observed?.disconnect();observed=null;
  if(window.IntersectionObserver&&clip.keys.length>18){
    observed=new IntersectionObserver(events=>{
     for(const {target:c,isIntersecting}of events){
        if(!c.isConnected)continue;
        if(isIntersecting){if(c.width!==232)renderThumb(c,previewKey.get(c))}
        else if(c.width!==16){c.width=16;c.height=11}
     }
    },{root:$('keys'),rootMargin:'0px 320px'})
  }
  $('keys').replaceChildren(...clip.keys.map((k,i)=>{
   const b=document.createElement('button'),a=document.createElement('span'),s=document.createElement('small');
   b.title='Перейти к кадру '+(i+1);
   a.textContent=String(i+1).padStart(2,'0');s.textContent=(!clip.loop&&i===clip.keys.length-1?'Конец':num(k.dt)+' с');
   a.append(s);b.append(captureFrame(k),a);
   b.onclick=()=>go(i);
   return b
  }));
  const empty=!clip.keys.length;
  $('noKeys').hidden=!empty;
  const span=duration()>0;
  $('ruler').hidden=!span;$('movieTools').hidden=empty;
  $('onion').hidden=empty;$('time').hidden=empty;
  $('keyOps').hidden=!key();
  $('moveLeft').disabled=which<=0;$('moveRight').disabled=which>=clip.keys.length-1;
  $('play').disabled=$('bake').disabled=clip.keys.length<2;$('scrub').disabled=!span;
  $('saveClip').disabled=empty;
  $('onion').disabled=empty;
  if(clip.keys.length<2)$('bakeBox').hidden=true;
  $('keys').querySelectorAll('button').forEach((el,i)=>el.classList.toggle('hasFace',!!clip.keys[i]?.pose.face));
  if(key()){
   $('timing').value=String(key().dt);$('ease').value=key().ease;
   $('timing').disabled=$('ease').disabled=!clip.loop&&which===clip.keys.length-1;
  }
  $('sample').hidden=!empty;
  timeline();
  const el=$('keys').children[which],target=$('keys');
  if(el){let dx=el.getBoundingClientRect().left-target.getBoundingClientRect().left;
   if(dx<0)target.scrollLeft+=dx-6;else if(dx+el.offsetWidth>target.clientWidth)target.scrollLeft+=dx+el.offsetWidth-target.clientWidth+6}
 }
 function stop(){
   const running=playing;playing=false;
   if(running){timeline();state();changed++}
 }
 function go(i){
  if(!clip.keys[i])return;
  stop();which=i;clock=when(i);pose=Pose.copy(key().pose);apply(true);panel();persist();label('');
 }
 function patchKeys(action){
  stop();record();label('');
  const keys=clip.keys;
  if(action==='add'){
   keys.splice(++which,0,{pose:Pose.copy(pose),dt:+$('timing').value||.5,ease:$('ease').value||'smooth'});
  }else if(!key())return;
  else if(action==='update')key().pose=Pose.copy(pose);
  else if(action==='delete'){keys.splice(which,1);which=Math.min(keys.length-1,which)}
  else if(action==='left'||action==='right'){
   const j=which+(action==='left'?-1:1);if(!keys[j])return;
   [keys[j],keys[which]]=[keys[which],keys[j]];which=j;
  }else if(action==='time'){
   const n=+$('timing').value;
   key().dt=Math.min(60,Math.max(1e-7,Number.isFinite(n)?n:.5));if(key().ease!==$('ease').value)delete key().span;key().ease=$('ease').value;
  }
  if(key()&&action!=='time'&&action!=='update'&&action!=='add')pose=Pose.copy(key().pose);
  clock=when(which);apply(action==='delete');panel();persist();state();
 }
 function seek(t,reset=false){
  const result=Pose.at(clip,t);if(!result)return;
  pose=result.pose;clock=t;apply(reset);
 }
 function play(){
  if(playing){stop();adjust();persist();return}
  if(clip.keys.length<2)return;
  if(clock>=duration()-.001||which===clip.keys.length-1&&Math.abs(clock-when(which))<.001)clock=0;
  seek(clock,true);playing=true;timeline();state();label('');
 }
 function step(dt){
  if(!playing)return;
  const t=clock+dt,end=duration();
  if(t>=end&&!clip.loop){seek(end);which=clip.keys.length-1;stop();panel();persist();return}
  seek(clip.loop?t%end:t);
 }
 function sync(){
  if(!playing)return;
  timeline();adjust();
 }
 function resetCloth(){
  if(!pose.pins?.length)return;
  stop();record();pose.pins=[];cloth.release();cloth.wake();adjust();persist();changed++;
 }
 function stopHere(){
   if(!playing)return;
   stop();adjust();persist();
 }
 function select(id){
   if(!puppet.spec.parts.some(b=>b.name===id))return;
   if(selected!==id){selected=id;adjust();changed++}
   label('');
 }
 function unpin(pin){
   if(!pose.pins.includes(pin))return;
   record();pose.pins=pose.pins.filter(p=>p!==pin);
   cloth.wake();adjust();persist();changed++;
 }
 // One action per confirmed movement, even if a click previews
 // hundreds of intermediate positions before the next click.
 function begin(x,y,q){
   stopHere();select(q.id);
   const before=snapshot(),saved=Pose.copy(pose);
   if(q.kind==='soft'){
     const p=cloth.byId[q.layer]?.nodes[q.i];if(!p)return;
     if(!strength)changeStrength(100);
     const a=puppet.point(q.id)[2],pin=q.pin,sc=puppet.scale;
     const ox=pin?p.tx+sc*(Math.cos(a)*pin.x-Math.sin(a)*pin.y):p.x;
     const oy=pin?p.ty+sc*(Math.sin(a)*pin.x+Math.cos(a)*pin.y):p.y;
     if(!cloth.pick(q.layer,ox,oy,q.i))return;
     drag={kind:'soft',dx:ox-x,dy:oy-y,before,saved,mesh:cloth.save()};
   }else{
     const solve=Pose.begin(puppet,pose,q.id,x,y,q.kind==='turn'?'turn':q.kind==='move'?'move':'auto',limit,
       {range:q.range,contact:q.contact,hinge:!!q.handle,lever:studioStage.pixels(11)});
     if(!solve)return;
     drag={...solve,before};
   }
   changed++;
 }
 function move(x,y){
   if(!drag)return;
   if(drag.kind==='soft'){
     cloth.move(x+drag.dx,y+drag.dy);cloth.wake();changed++;return;
   }
   pose=drag.move(x,y);apply();adjust();
 }
 function finish(commit=true){
   if(!drag)return;
   const end=drag;drag=null;
   if(end.kind==='soft'){
     const pin=cloth.hold();
     if(commit&&pin){
       pose.pins=pose.pins.filter(p=>p.id!==pin.id||p.i!==pin.i);
       if(pose.pins.length<128)pose.pins.push(pin);
       else label('Все 128 точек заняты. Нажмите на оранжевую точку, чтобы снять крепление.');
     }
     cloth.release();cloth.wake();
   }
   if(!commit){
     pose=end.saved;apply();
     if(end.mesh)cloth.load(end.mesh);
   }else if(snapshot()!==end.before){
     record(end.before);persist();
   }
   adjust();changed++;
 }
 function overlay(before=false){
   if(!before){direct.draw();return}
   if(!trace||playing||!clip.keys.length)return;
   const k=clip.keys[Math.max(0,which-1)];if(!k)return;
   ctx.save();ctx.globalAlpha=.22;drawReference(ctx,k);ctx.restore();
 }
 function json(){
  return {...clip,axis:'x-right,y-down',angles:'offset in radians relative to parent',stage:[920,650],scale:puppet.scale,origin:[rest.x,rest.y],physics:{gravity:+$('gravity').value,strength}};
 }
 function faceFrame(sign){
  if(!clip.keys.length)return;
  stop();direct.cancel();
  const fps=faceRate(),n=Math.floor(clock*fps+1e-6)+sign;
  const max=Math.round(duration()*fps)-(clip.loop?1:0);
  const t=Math.max(0,Math.min(n,max))/fps;
  seek(t,true);which=Pose.at(clip,t).index;panel();persist();state();
 }
 function faceRate(){
  const end=duration(),rate=+$('fps').value||24;
  if(!end)return rate;
  return Math.max(clip.loop?2:1,Math.round(end*rate))/end;
 }
 function changeFace(edit,scope='key',merge=false){
  if(!puppet||mode!=='pose')return false;
  stop();direct.cancel();
  const before=snapshot(),f=edit(pose.face);
  const out=FaceTime.stamp({film:clip,solo:true,time:clock,scope,fps:faceRate(),apply:edit});
  if(!out&&JSON.stringify(f)===JSON.stringify(pose.face))return false;
  if(!merge)record(before);
  if(out){
    const prior=Pose.at(clip,clock).pose;
    const floating=JSON.stringify([prior.x,prior.y,prior.angles,prior.pins])!==JSON.stringify([pose.x,pose.y,pose.angles,pose.pins]);
    which=out.which;clock=out.clock;clip.keys=out.keys;
    if(!floating)pose=Pose.at(clip,clock).pose;
  }
  FaceKit.update(pose,f);apply();panel();persist();state();
  return true
 }
 function addSample(){
  if(clip.keys.length)return;
  stop();record();
  clip=Pose.read(samples[idx],puppet.spec);
  clip.loop=true;
  if(FaceKit.available&&globalThis.tact?.page==='face'){
    const seq=origin==='mira-sport'?[1108,1105,1106,1107]:origin==='vika-cup'?[1258,1001,1260,1264]:[];
    for(const [i,k] of clip.keys.entries()){
      const fallback=seq[i]==null?undefined:FaceKit.choose(null,seq[i]);
      FaceKit.update(k.pose,pose.face||fallback);
    }
    const fps=faceRate(),at=Math.round(.26*fps)/fps;
    const out=FaceTime.stamp({film:clip,solo:true,scope:'frame',time:at,fps,apply:f=>FaceKit.choose(f,FaceKit.blink(origin),[0,1])});
    if(out)clip.keys=out.keys
  }
  go(0);play();
 }
 async function open(file){
  try{
   const obj=JSON.parse(await file.text());
   if(obj.pose?.face||obj.keys?.some(k=>k.pose?.face))await FaceKit.ready();
   const n=models.findIndex(p=>p.id===obj.id);
   if(n<0)throw Error('Файл относится к другому персонажу');
   const isPose=!!obj.transforms;
   const project=isPose?null:Pose.read(obj,models[n]);
   let restored=null;
   if(isPose){
    if(obj.pose)restored=Pose.checked(obj.pose,models[n]);
    else{
     const t=obj.transforms,angles={};
     for(const b of models[n].parts)angles[b.name]=Pose.wrap(t[b.name]?.[2]-(b.parent?t[b.parent]?.[2]:0));
     restored=Pose.checked({x:t.pelvis[0],y:t.pelvis[1],angles},models[n]);
    }
   }
   if(n!==idx)await choose(n);
   setMode('pose');stop();record();
   if(project){
    clip=project;go(0);
    if(Number.isFinite(obj.physics?.gravity)){$('gravity').value=String(obj.physics.gravity);$('gravity').dispatchEvent(new Event('input'))}
    if(Number.isFinite(obj.physics?.strength))changeStrength(Math.max(0,Math.min(150,Math.round(obj.physics.strength*100))));
   }else{
    pose=restored;apply(true);
    if(obj.mesh)cloth.load(obj.mesh);
    panel();persist();
   }
   label(isPose?'Поза открыта.':'Открыта анимация. Кадров — '+clip.keys.length+'.');
  }catch(e){label('Не удалось прочитать файл. '+e.message)}
 }
 async function bake(){
  if(controller||clip.keys.length<2)return;
  stop();controller=new AbortController();
  const signal=controller.signal,saveBox=$('bakeBox'),fps=+$('fps').value,type=$('outputType').value;
  const project=structuredClone(json());
  $('bakeNow').disabled=true;$('cancelBake').hidden=false;
  label('Расчёт движения…');
  try{
   const blob=await Sequence.render({clip:project,rig:puppet,box:{...box},layers:{...layers},order:order.slice(),type,fps,settings:clothSettings(),signal,progress:(i,n)=>label('Подготовка кадров · '+i+' / '+n)});
   if(signal.aborted)return;
   saveAs(URL.createObjectURL(blob),project.id+'-'+fps+'fps.'+(type==='zip'?'zip':'png'));
   label('Готово · '+(blob.size/1048576).toFixed(1).replace('.',',')+' МБ');
  }catch(e){label(e.message)}
  finally{controller=null;$('bakeNow').disabled=false;$('cancelBake').hidden=true}
 }
 function shortcuts(e){
   if(mode!=='pose'||e.altKey||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return false;
   if((e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){(e.shiftKey?$('redo'):$('undo')).click()}
   else if(e.ctrlKey||e.metaKey)return false;
   else if(e.code==='Space')play();
   else if(e.code==='KeyK')patchKeys('add');
   else if(e.key==='Escape')reset();
   else if(clip.keys.length&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))go(Math.max(0,Math.min(clip.keys.length-1,which+(e.key==='ArrowRight'?1:-1))));
   else return false;
   e.preventDefault();return true;
 }
 function attach(){
  
  $('joint').onchange=()=>{stop();select($('joint').value)};
  $('jointAngle').oninput=e=>{
   stop();if(!newSlider){record();newSlider=true}
   Pose.set(pose,joint(),+e.target.value/d,limit);apply();adjust();
  };
  $('jointAngle').onchange=()=>{newSlider=false;persist()};
  $('zeroJoint').onclick=()=>{stop();record();pose.angles[selected]=0;if(pose.bends)delete pose.bends[selected];apply();adjust();persist()};
  $('otherBend').onclick=()=>{direct.cancel();stop();record();Pose.reverse(puppet,pose,selected,limit);apply();adjust();persist()};
  $('limits').onchange=()=>{
   stop();limit=$('limits').checked;
   if(limit){record();for(const b of puppet.spec.parts)Pose.set(pose,b,pose.angles[b.name],true);apply();persist()}
   adjust();
  };
  $('undo').onclick=()=>history(undo,redo);$('redo').onclick=()=>history(redo,undo);
  $('poseReset').onclick=reset;$('unpin').onclick=resetCloth;
  $('handles').onclick=()=>{handles=!handles;$('handles').setAttribute('aria-pressed',String(handles));changed++};
  $('onion').onclick=()=>{trace=!trace;$('onion').setAttribute('aria-pressed',String(trace));changed++};
  $('sample').onclick=addSample;
  for(const [id,act] of [['add','add'],['updateKey','update'],['moveLeft','left'],['moveRight','right'],['delKey','delete']])$(id).onclick=()=>patchKeys(act);
  $('timing').onchange=$('ease').onchange=()=>patchKeys('time');
  $('loop').onchange=()=>{record();clip.loop=$('loop').checked;clock=Math.min(clock,duration());panel();persist()};
  $('play').onclick=play;
  $('scrub').oninput=()=>{
   const rate=faceRate(),max=Math.max(0,Math.round(duration()*rate)-(clip.loop?1:0));const t=Math.min(max,Math.round(+$('scrub').value*rate))/rate;stop();seek(t,true);which=Pose.at(clip,t)?.index??-1;adjust();timeline();state();
  };
  $('scrub').onchange=()=>{panel();persist()};
  $('saveClip').onclick=()=>output(json(),'animation');
  $('loadClip').onclick=()=>$('clipFile').click();
  $('clipFile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)open(f)};
  $('bake').onclick=()=>{$('bakeBox').hidden=!$('bakeBox').hidden};
  $('bakeNow').onclick=bake;$('cancelBake').onclick=()=>controller?.abort();
 }
 return {init,usedFace,enter,leave,apply,begin,move,finish,overlay,step,sync,shortcuts,attach,reset,json,panel,
  changeFace,faceFrame,faceRate,go,get keyCount(){return clip.keys.length},get cursor(){return which},get pose(){return pose},get playing(){return playing},get selected(){return selected},
  stopHere,keep:persist,select,unpin,get handles(){return handles},get clock(){return clock},get revision(){return changed}};
})();

;
/* One canvas, one primary pointer. A press is tentative until the pointer
   travels past the slop distance. Taps and drags share the same solver. */
const studioStage=(()=>{
 'use strict';
 const clamp=(x,l,h)=>Math.min(h,Math.max(x,l));
 let width=920,left=0,ratio=1,dpr=1;
 const pixels=n=>n*ratio;
 // Limit the amount of unused space at the sides on a narrow screen.
 // The transparent exports and saved animations still use 920 x 650.
 function size(){
   const r=canvas.getBoundingClientRect(),holder=canvas.parentElement;
   const avail=globalThis.tact?Math.max(1,holder.clientWidth):Math.max(1,r.width);
   const [l,,h]=puppet.spec.visual.sourceBounds;
   const padded=(h-l)*puppet.scale+103;
   width=(mode==='pose'||mode==='rig')?clamp(Math.max(padded,globalThis.tact?avail*650/Math.max(1,holder.clientHeight):avail*1.47),globalThis.tact?505:590,920):920;
   width=Math.round(width);
   canvas.style.aspectRatio=width+' / 650';
   if(globalThis.tact){
     const widthCss=Math.min(avail,Math.max(1,holder.clientHeight)*width/650);
     canvas.style.width=widthCss+'px';canvas.style.height=widthCss*650/width+'px';
   }
   const w=Math.max(1,canvas.getBoundingClientRect().width);
   ratio=width/w;
   dpr=Math.max(.8,Math.min(1.97,ratio));
   follow(true);dirty++;
 }
 function follow(snap=false){
   if(width===920){left=0;return}
   const [x]=puppet.point('pelvis'),center=x+460-box.x;
   const limit=(width-Math.min(width-60,(puppet.spec.visual.sourceBounds[2]-puppet.spec.visual.sourceBounds[0])*puppet.scale))/2;
   if(snap)left=clamp(center-width/2,0,920-width);
   else left=clamp(left+Math.sign(center-left-width/2)*Math.max(0,Math.abs(center-left-width/2)-Math.max(9,limit-32)),0,920-width);
 }
 function point(e){
   const r=canvas.getBoundingClientRect();
   return [left+clamp((e.clientX-r.left)*width/r.width,.01,width-.01),clamp((e.clientY-r.top)*650/r.height,.01,649.99)];
 }
 function start(){
   const sx=canvas.width/width;
   ctx.setTransform(1,0,0,1,0,0);
   ctx.drawImage(back,left*2,0,width*2,1300,0,0,canvas.width,canvas.height);
   ctx.setTransform(sx,0,0,2,-left*sx,0);
 }
 // Cache the original opaque margins, so a transparent offset between
 // the cheek and the neck on an attached sprite cannot block a move.
 const outlines=new WeakMap();
 function contour(item){
   if(outlines.has(item))return outlines.get(item);
   const im=item.image,W=im.naturalWidth,H=im.naturalHeight;
   const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;
   const g=tmp.getContext('2d',{willReadFrequently:true});
   g.drawImage(im,0,0);
   const a=g.getImageData(0,0,W,H).data,ends=[];
   for(let y=0;y<H;y++){
     let l=W,r=0;
     for(let x=0;x<W;x++)if(a[4*(y*W+x)+3]>45){l=Math.min(l,x);r=x+1}
     if(l<r)ends.push(l,y,r,y);
   }
   tmp.width=tmp.height=1;
   outlines.set(item,ends);return ends;
 }
 function extent(){
   let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
   for(const id of order){
     const item=layers[id];if(!item?.visible)continue;
     const body=byName(id);if(!body)continue;
     const [c,s,u,v,px,py]=RigSprites.transform(puppet,body,item),q=contour(item);
     for(let i=0;i<q.length;i+=2){
       const x=q[i]*c+q[i+1]*u+px,y=q[i]*s+q[i+1]*v+py;
       l=Math.min(x,l);t=Math.min(y,t);r=Math.max(x,r);b=Math.max(y,b);
     }
   }
   if(l===Infinity){const [x,y]=puppet.point('pelvis');return {l:x,r:x,t:y,b:y}}
   return {l,r,t,b};
 }
 function placement(){
   const {l,t,r,b}=extent(),[x,y]=puppet.point('pelvis');
   // Keep the silhouette reachable, including when catching a flying pose.
   // Never snap to a different position at the start of a drag.
   const x0=left+Math.min(10,(width-r+l)/2),y0=Math.min(8,(620-b+t)/2);
   const range=[
    Math.max(0,Math.min(x,x+x0-l)),Math.max(0,Math.min(y,y+y0-t)),
    Math.min(920,Math.max(x,x+left+width-(x0-left)-r)),Math.min(625,Math.max(y,y+620-y0-b))
   ];
   return {range,center:[(l+r)*.5,(t+b)*.5]};
 }
 return {size,follow,point,start,pixels,placement,extent,get scale(){return dpr},get left(){return left},get width(){return width}};
})();

const direct=(()=>{
 'use strict';
 const {hypot,min,max}=Math;
 let press=null,pending=null,hover=null,active=null,pointerFrame=0,lastHover=null;
 let statusText='';
 const moved=(a,p)=>hypot(p[0]-a[0],p[1]-a[1]);
 const bodyText=id=>id==='trunk'||id==='pelvis'?'Весь персонаж':human(id);
 const loc=(id)=>puppet.point(id).slice(0,2);
 const end=b=>/^(hand|foot)_/.test(b.name);
 const middle=b=>/^(forearm|shin)_/.test(b.name);
 const ready=()=>mode==='pose'&&!editor.playing;
 const marker=b=>loc(b.name);
 const css=(n)=>studioStage.pixels(n);
 const supports=()=>puppet.spec.parts.filter(b=>end(b)||middle(b));
 // Keep dots apart for crossed limbs. Only the handles move. A thin
 // leader and the original joint stay on the actual skeleton.
 function locations(){
   const a=supports().map(b=>{
     const p=marker(b);
     return {b,p,h:p.slice(),r:css(end(b)?10.1:8.1)};
   });
   if(!editor.handles)return a;
   const pad=css(1.6),u=studioStage.left,v=u+studioStage.width;
   for(let pass=0;pass<12;pass++){
     let overlap=false;
     for(let j=0;j<a.length;j++){
       const {h,r}=a[j];
       h[0]=min(v-r,max(u+r,h[0]));h[1]=min(650-r,max(r,h[1]));
       for(let k=0;k<j;k++){
         const t=a[k].h,d=moved(h,t),target=r+a[k].r+pad;
         if(d>target-.025)continue;
         const step=(target-d)*.5;
         const dx=d>.0001?(h[0]-t[0])*step/d:step;
         const dy=d>.0001?(h[1]-t[1])*step/d:0;
         h[0]+=dx;h[1]+=dy;t[0]-=dx;t[1]-=dy;overlap=true;
       }
     }
     if(!overlap)break;
   }
   return a;
 }
 const instruct='Тяните за фон или за деталь. Можно нажать на деталь, затем на новое место.';
 // Thin tips are hard to touch precisely. Only sample a small
 // neighborhood after testing both the exact pixel and visible handles.
 const halo=document.createElement('canvas'),probe=halo.getContext('2d',{willReadFrequently:true});
 function beside(x,y,range){
   const r=Math.ceil(range),n=2*r+1;
   if(halo.width!==n||halo.height!==n)halo.width=halo.height=n;
   probe.setTransform(1,0,0,1,0,0);probe.clearRect(0,0,n,n);
   probe.translate(r+.5-x,r+.5-y);renderSkin(probe);
   const rgba=probe.getImageData(0,0,n,n).data;
   let best=null,score=range*range;
   for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){
     const d=i*i+j*j;
     if(d>0&&d<=score&&rgba[((j+r)*n+i+r)*4+3]>100){
       best=[x+i,y+j];score=d;
     }
   }
   return best;
 }
 const actionText=(q)=>{
   if(q.kind==='move')return 'Переместить персонажа';
   if(q.kind==='soft')return q.pin?'Снять крепление или потянуть':'Потянуть за край';
   if(q.kind==='ik')return /^(hand|forearm)/.test(q.id)?'Согнуть руку':'Согнуть ногу';
   return q.id==='head'?'Наклонить голову':'Повернуть';
 };
 function help(){
   if(mode!=='pose'&&mode!=='rig')return;
   let text=instruct;
   if(mode==='rig')text=puppet.mouse?'Отпустите, чтобы бросить.':'Коснитесь сцены, чтобы остановить движение.';
   else if(editor.playing)text='Коснитесь сцены, чтобы остановить анимацию и поправить позу.';
   else if(pending)text=pending.q.label+' · укажите новое место';
   else if(active)text=active.label+(active.kind==='soft'?' · отпустите, чтобы закрепить':'');
   else if(hover?.bg)text='Нажмите на фон или потяните за него, чтобы переместить персонажа.';
   else if(hover?.kind==='move')text='Потяните за корпус, чтобы переместить персонажа.';
   else if(hover)text=hover.label+' · '+actionText(hover).toLocaleLowerCase('ru');
   if(statusText!==text||$('help').textContent!==text){$('help').textContent=text;statusText=text}
   if(ready()){
     const hint=pending?'Укажите место':'Поза';
     if($('status').textContent!==hint)$('status').textContent=hint;
     $('status').dataset.live=pending?'1':'0';
   }
   $('cancelTarget').hidden=!pending;
   $('guide').classList.toggle('choosing',!!pending);
   canvas.style.cursor=press?.started?'grabbing':pending?'crosshair':hover?.kind==='move'?'move':'grab';
 }
 function pinAt(x,y,touchscreen){
   let best=null,dist=css(touchscreen?14:9);
   for(const pin of editor.pose.pins||[]){
     const p=cloth.byId[pin.id]?.nodes[pin.i];if(!p||!layers[pin.id]?.visible)continue;
     const d=hypot(p.x-x,p.y-y);
     if(d<dist){dist=d;best={pin,node:p}}
   }
   return best;
 }
 function pick(x,y,touchscreen=false,forceTurn=false,allowSnap=true){
   const layer=hitLayer(x,y),body=layer?byName(layer):null;
   const hit=(id,kind,label,extra={})=>({id,kind,layer,label,...extra});
   const pinned=!forceTurn&&pinAt(x,y,touchscreen);
   if(pinned){
     const {pin,node}=pinned;
     return hit(cloth.byId[pin.id].f.bone,'soft',human(pin.id),{layer:pin.id,i:pin.i,pin,point:[node.x,node.y]});
   }
   if(forceTurn&&body)return hit(body.name,'turn',human(body.name));
   const spots=locations(),where=[x,y];
   const jointPick=({b,p,h})=>{
     const pin={point:p,handle:h,contact:false};
     if(end(b))return hit(b.name,'ik',human(b.name),pin);
     return hit(b.parent,'turn',human(b.name.startsWith('shin')?'knee_'+b.name.slice(-1):'elbow_'+b.name.slice(-1)),pin);
   };
   if(editor.handles){
     const directHit=spots.find(({h,r})=>moved(h,where)<=r);
     if(directHit)return jointPick(directHit);
     let nearest=null,d=css(2.4);
     for(const item of spots){
       const gap=moved(item.p,where);
       if(gap<d){nearest=item;d=gap}
     }
     if(nearest)return jointPick(nearest);
   }
   // Use the actual hand-held prop even if a hinge lies under the cup.
   if(body&&end(body)&&layer!==body.name)return hit(body.name,'ik',human(layer),{contact:true});
   let best=null,score=Infinity;
   for(const spot of spots){
     const {b,h}=spot,dist=moved(where,h);
     const radius=css(touchscreen?(end(b)?18:14):(end(b)?11:8));
     const related=body&&(body.name===b.name||body.name===b.parent);
     const priority=dist/(radius*(related?1.18:1));
     if(priority>1||priority>=score)continue;
     if(!related&&body&&dist>css(touchscreen?10:6)&&(!editor.handles||!end(b)))continue;
     if(body&&end(body)&&body.name!==b.name&&dist>css(4))continue;
     if(!editor.handles&&!related&&layer)continue;
     best=spot;score=priority;
   }
   if(best){
     if(end(best.b)&&layer===best.b.name&&moved(best.p,where)>css(7))
       return hit(best.b.name,'ik',human(best.b.name),{contact:true});
     return jointPick(best);
   }
   const net=cloth.byId[layer];
   if(net&&body){
     const q=cloth.nearest(layer,x,y);
     const {kind,span}=net.f;
     const corner=q&&q.dist<=max(11,min(32,span*puppet.scale*.105));
     // A bang can cross an eye or the bridge of the nose. In the
     // central face oval the intended target is the head underneath.
     if(kind==='hair'||kind==='hair_back'){
       const [cx,cy]=Pose.jointTip(puppet,body),[nx,ny]=puppet.point(body.name);
       const radius=body.radius*puppet.scale;
       if(hypot(x-cx-.16*(nx-cx),y-cy-.16*(ny-cy))<radius*(touchscreen?.72:.65))return hit(body.name,'turn','Голова');
     }
     const edge=q&&(kind!=='hair'&&kind!=='hair_back'&&kind!=='skirt'||corner&&q.node.w>(kind==='skirt'?.23:.21));
     if(edge)return hit(body.name,'soft',human(layer),{i:q.i,point:[q.node.x,q.node.y]});
   }
   if(!body){
     if(allowSnap){
       const near=beside(x,y,css(touchscreen?9:3));
       if(near)return pick(...near,touchscreen,forceTurn,false);
     }
     return hit('trunk','move','Весь персонаж',{bg:true});
   }
   const id=body.name;
   if(id==='trunk'||id==='pelvis')return hit(id,'move',bodyText(id));
   if(end(body)||middle(body))return hit(id,'ik',human(id),{contact:true});
   return hit(id,'turn',human(id));
 }
 function clearHover(){
   lastHover=null;
   if(pointerFrame)cancelAnimationFrame(pointerFrame);
   pointerFrame=0;
   if(hover){hover=null;dirty++}
 }
 function hoverAt(e){
   if(!ready()||e.pointerType==='touch'||e.buttons)return;
   lastHover=[studioStage.point(e),e.shiftKey];
   if(pointerFrame)return;
   pointerFrame=requestAnimationFrame(()=>{
     pointerFrame=0;
     if(!lastHover||pending||press||!ready())return;
     const [p,shift]=lastHover;lastHover=null;
     const q=pick(...p,false,shift);
     hover={...q,p};dirty++;help();
   });
 }
 function start(q,point){
   if(q.kind==='move'){
     const place=studioStage.placement();
     q={...q,range:place.range};
   }
   if(q.handle&&moved(q.handle,q.point)>css(1.5)){
     q={...q,shift:[point[0]-q.point[0],point[1]-q.point[1]]};
     point=q.point;
   }
   active=q;
   editor.begin(point[0],point[1],q);
 }
 function commit(accept){
   if(active)editor.finish(accept);
   active=null;
 }
 function releaseId(id){
   if(id!=null&&canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);
 }
 function cancel(){
   const was=!!(press||pending||active),id=press?.id;
   if(press?.physics){puppet.release();cloth.release()}
   press=pending=null;touch=null;
   commit(false);clearHover();releaseId(id);
   if(was){dirty++;state()}else if(puppet)help();
   return was;
 }
 function down(e){
   if(e.button!==0||e.isPrimary===false||press)return;
   if(mode==='source')return;
   const p=studioStage.point(e);
   if(mode==='parts'){
     const [x,y]=p,found=grid.find(o=>x>=o.x&&x<=o.x+o.w&&y>=o.y&&y<=o.y+o.h);
     if(found){$('slot').value=found.id;$('slot').onchange()}
     return;
   }
   clearHover();
   if(e.altKey&&!pending){
     const id=hitLayer(...p);
     if(id){
       const body=byName(id)?.name;
       if(mode!=='rig')setMode('rig');
       if(puppet.grab(...p,body)){
         press={id:e.pointerId,physics:true,started:true};
         touch=e.pointerId;canvas.setPointerCapture(touch);
         paused=false;state();e.preventDefault();return;
       }
     }
   }
   const catchIt=mode==='rig'||editor.playing;
   if(mode==='rig')setMode('pose');
   editor.stopHere();
   const finger=e.pointerType!=='mouse';
   const q=pending?.q||pick(...p,finger,e.shiftKey);
   const from=pending?.from||p;
   press={id:e.pointerId,p,from,q,finger,second:!!pending,catchIt,started:false};
   touch=e.pointerId;canvas.setPointerCapture(touch);
   if(!pending)editor.select(q.id);
   if(pending&&moved(from,p)>css(finger?8:4))preview(p);
   dirty++;help();e.preventDefault();
 }
 function preview(p){
   const origin=press||pending;
   if(!origin)return;
   if(!active){start(origin.q,origin.from);help()}
   if(active.shift){
     // Blend a displaced handle back onto the finger without jumping
     // on contact. The second tap is interpreted in scene coordinates.
     const w=max(0,1-moved(p,origin.from)/max(css(11),hypot(...active.shift)*2));
     p=[p[0]-w*active.shift[0],p[1]-w*active.shift[1]];
   }
   editor.move(...p);dirty++;
 }
 function move(e){
   if(e.isPrimary===false)return;
   if(!press){
     if(!pending){hoverAt(e);return}
     if(e.pointerType!=='mouse'||e.buttons)return;
     const p=studioStage.point(e);
     if(moved(pending.from,p)>css(3))preview(p);else commit(false);
     return;
   }
   if(press.id!==e.pointerId)return;
   const p=studioStage.point(e);
   if(press.physics){puppet.move(...p);return}
   if(!press.started&&moved(press.p,p)>css(press.finger?6:3)){
     press.started=true;pending=null;
   }
   if(press.started)preview(p);
   e.preventDefault();
 }
 function up(e){
   if(!press||press.id!==e.pointerId)return;
   const p=studioStage.point(e),s=press;
   const dragged=s.started||moved(s.p,p)>css(s.finger?6:3);
   if(s.physics){puppet.release();cloth.release();press=null;touch=null;releaseId(s.id);state();return}
   if(dragged||s.second){
     const cancelAtStart=moved(s.from,p)<=css(s.finger?6:3);
     if(!cancelAtStart)preview(p);
     pending=null;commit(!cancelAtStart);
   }else if(s.catchIt){
     editor.keep();
   }else if(s.q.pin){
     editor.unpin(s.q.pin);
   }else if(s.q.bg){
     // One tap on the background sets the centre. A drag on the same
     // background always uses relative movement with no initial snap.
     const {center,range}=studioStage.placement();
     active={...s.q,range};
     editor.begin(...center,active);
     editor.move(...p);commit(true);
   }else{
     pending={from:s.from,q:s.q};
   }
   press=null;touch=null;releaseId(s.id);dirty++;state();e.preventDefault();
 }
 function draw(){
   if(!ready())return;
   const S=studioStage.scale;
   ctx.save();
   const spots=locations();
   if(editor.handles){
    for(const {p,h} of spots)if(moved(p,h)>3.6*S){
      seg(...p,...h,'#fff',3.6*S);seg(...p,...h,'#765ad3',1.5*S);
      dot(...p,2.25*S,'#7155c7','#fff');
    }
    for(const {b,h} of spots){
      const [x,y]=h,large=end(b);
      const color=large?'#6544d3':'#625588';
      dot(x,y,S*(large?7.3:4.7),'#ffffffda',color);
      if(large)dot(x,y,3.55*S,color);
    }
   }
   for(const pin of editor.pose.pins||[]){
    const p=cloth.byId[pin.id]?.nodes[pin.i];
    if(p&&layers[pin.id]?.visible)dot(p.x,p.y,5.6*S,'#ffb15f','#714018');
   }
   const q=active||pending?.q||press?.q||hover;
   if(q&&!q.bg){
     const b=puppet.spec.parts.find(a=>a.name===q.id);
     const x0=press?.from||pending?.from||q.p;
     let point=q.point||x0;
     if(q.kind==='ik'||q.kind==='turn'){
       const start=q.id==='trunk'?loc('pelvis'):loc(q.id);
       const tip=Pose.jointTip(puppet,b);
       if(q.kind==='turn'){
        ctx.setLineDash([3*S,5*S]);seg(...start,...tip,'#805bdeaa',2.4*S);ctx.setLineDash([]);
        dot(...start,3.2*S,'#7653db','#fff');
       }
       point=q.kind==='turn'?tip:start;
       if(q.handle){
         const spot=spots.find(({b})=>end(b)?b.name===q.id:b.parent===q.id);
         if(spot)point=spot.h;
       }
     }else if(q.kind==='soft'){
       const node=cloth.byId[q.layer]?.nodes[q.i];if(node)point=[node.x,node.y];
     }else point=loc('pelvis');
     if(point){
       const color=q.kind==='soft'?'#bc6c17':'#6842d2';
       dot(...point,10.5*S,'#ffffffad',color);
       dot(...point,5.7*S,color,'#fff');
     }
   }
   if(pending){
     const [x,y]=pending.from;
     ctx.setLineDash([3*S,4*S]);ctx.beginPath();ctx.arc(x,y,16*S,0,2*Math.PI);ctx.strokeStyle='#603adb';ctx.lineWidth=2.2*S;ctx.stroke();
   }
   ctx.restore();
 }
 function attach(){
   canvas.onpointerdown=down;canvas.onpointermove=move;canvas.onpointerup=up;
   canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===press?.id)cancel()};
   canvas.onpointerleave=()=>{
     clearHover();
     if(!press){if(pending)commit(false);help()}
   };
   // No synthetic click after a touch, no mouse force after losing focus.
   window.addEventListener('blur',cancel);
   document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
   document.addEventListener('pointerdown',e=>{
     if(e.target!==canvas&&e.isPrimary!==false&&e.target!==$('cancelTarget'))cancel();
   },true);
   $('cancelTarget').onclick=cancel;
   canvas.oncontextmenu=e=>{if(pending){cancel();e.preventDefault()}};
   // A browser toolbar appearing on a phone or a change of window
   // height can fire resize without moving the canvas in stage coordinates.
   // Keep a two-tap selection until its actual coordinate system changes.
   let last=canvas.getBoundingClientRect().width;
   const resized=()=>{
     if(!puppet)return;
     const w=canvas.getBoundingClientRect().width;
     if(!w||Math.abs(last-w)<.5)return;
     last=w;cancel();studioStage.size();
   };
   window.addEventListener('resize',resized);
   if(typeof ResizeObserver!=='undefined')new ResizeObserver(resized).observe(canvas);
 }
 function key(e){
   if(!press&&!pending)return false;
   if(e.key==='Escape'){e.preventDefault();cancel();return true}
   if(e.key==='Enter'&&pending&&active){e.preventDefault();pending=null;commit(true);dirty++;state();return true}
   if(['Control','Meta','Alt','Shift','Tab'].includes(e.key))return false;
   cancel();return false;
 }
 return {attach,pick,locations,cancel,help,draw,key,get armed(){return pending?.q},get active(){return active}};
})();

;
'use strict';
const $=id=>document.getElementById(id),canvas=$('board'),ctx=canvas.getContext('2d'),K=128,F=620,V=planck.Vec2;
const world=new planck.World(V(0,12)),frame=world.createBody();
for(const [x,y,w,h] of [[460,670,540,50],[-50,320,50,420],[970,320,50,420],[460,-50,540,50]])frame.createFixture(new planck.Box(w/K,h/K,V(x/K,y/K)),{friction:.55});
let puppet,paused=false,colliders=false,acc=0,ts=0,idx=0,touch=null,throws=0,mode='pose',springs={},originalImage,box,grid=[];
let cloth=null,strength=1,showMesh=false,tickNumber=0,dirty=0;
function clothSettings(){
 return {gravity:world.getGravity().y*K,strength,floor:F,collide:true,pins:mode==='pose'?editor.pose?.pins:[]};
}
function changeStrength(value){
 $('strength').value=String(value);strength=value/100;
 $('strengthVal').textContent=value+'%';
 if(!strength)cloth.reset();
 cloth.wake();dirty++;
}
const partsRU={elbow:'Локоть',knee:'Колено',chain:'Цепочка',crown:'Корона',brow:'Бровь',hair:'Волосы',upper_arm:'Плечо',forearm:'Предплечье',hand:'Кисть',thigh:'Бедро',shin:'Голень',foot:'Стопа',pelvis:'Таз',trunk:'Корпус',head:'Голова',wing:'Крыло',tail:'Хвост',card:'Карточка',prop:'Предмет',hair_back:'Волосы сзади',braid:'Коса',bow:'Бант',scarf:'Шарф',bag:'Сумка',cup:'Кружка',pet:'Спутник',hat:'Шляпа',hair_front:'Прядь',collar:'Воротник',ribbon:'Лента',skirt:'Юбка',ear:'Ухо',horn:'Рог',cape:'Плащ',flower:'Цветок',halo:'Нимб'};
function state(){
 if(!puppet)return;
 const s=puppet.spec,flight=mode==='rig';
 $('status').textContent=flight?(paused?'Пауза':puppet.mouse?'Захват':'Свободное движение'):editor.playing?'Воспроизведение':'Поза';
 $('status').dataset.live=flight||editor.playing?'1':'0';
 $('pause').textContent=paused?'Продолжить':'Пауза';
 $('geo').setAttribute('aria-pressed',String(colliders&&showBones));
 $('drop').textContent=flight?'Поймать':'Отпустить';
 $('drop').title=flight?'Зафиксировать текущее положение':'Свободное падение';
 $('drop').classList.toggle('act',flight);
 $('ragLive').hidden=!flight;
 $('precision').toggleAttribute('inert',flight);
 $('poseReset').title=flight?'Вернуть исходное положение':'Сбросить позу · Esc';
 $('uncertainty').textContent=[s.notes,s.estimated.length?'Часть суставов скрыта. Их положение оценено по кадру.':''].filter(Boolean).join(' ');
 if(mode==='source'||mode==='parts'){
   $('help').textContent=mode==='parts'?'Нажмите на деталь, чтобы изменить её или скачать PNG.':'Фрагмент исходного кадра в том же масштабе.';
 }else direct.help();
}
function setMode(value,initial=false){
 const previous=mode;
 if(value==='source'&&!originalImage){const n=idx;Assets.photo(n).then(im=>{if(idx===n){originalImage=im;dirty++}}).catch(e=>globalThis.tact?.report(e.message))}
 if(!initial){
   direct.cancel();
   if(previous==='pose'&&value!=='pose')editor.leave();
   if(previous==='rig'&&value!=='rig'&&value!=='pose')editor.enter('rig');
 }
 mode=value;touch=null;puppet.release();cloth.release();acc=0;tickNumber=0;dirty++;
 const live=value==='pose'||value==='rig';
 canvas.dataset.mode=value;document.body.dataset.view=value;
 for(const id of ['poseBar','posePanel','poseFloat','tuneBar'])$(id).hidden=!live;
 $('skinPanel').hidden=live;
 $('sourceNote').hidden=live;
 if(value==='pose'&&(previous!=='pose'||initial))editor.enter(previous,initial);
 if(live){paused=false;cloth.wake()}
 for(const b of document.querySelectorAll('button[data-scene]'))b.setAttribute('aria-pressed',String(b.dataset.scene===(live?'pose':value)));
 studioStage.size();state();
}
function fitStage(spec){
 const [l,t,r,b]=spec.visual.sourceBounds;
 const scale=Math.min(552/(b-t),812/(r-l),536/spec.extent);
 const ox=460-(l+r)*.5*scale,oy=F-18-b*scale;
 return {ox,oy,x:ox+scale*spec.points.pelvis[0],y:oy+scale*spec.points.pelvis[1],height:spec.extent*scale,unit:K,scale};
}
async function choose(n,custom=null){
 n=(n+models.length)%models.length;
 const token=++editToken,s=models[n];
 const [batch,photo]=await Promise.all([
  Assets.skin(n).then(source=>decodeSkin(custom||source,s)),
  mode==='source'||!Assets.hosted?Assets.photo(n):null,
  editor.usedFace(s.id)?FaceKit.ready():null
 ]);
 if(token!==editToken)return;
 if(puppet){direct.cancel();if(mode==='pose')editor.leave();puppet.destroy();if(mode==='rig')mode='pose'}
 idx=n;touch=null;paused=false;acc=0;springs={};box=fitStage(s);originalImage=photo;
 puppet=createRig(planck,world,s,box);
 cloth=Fabric.create(puppet);springs={fabric:cloth,warp:RigWarp};
 layers=batch.layers;order=batch.order.slice();
 keys=[...mainKeys.filter(k=>s.parts.some(p=>p.name===k)),...s.visual.extras.map(e=>e.id)];mapKey=new Map(keys.map(k=>[k.toLowerCase(),k]));
 $('slot').value='head';activePoint='p';note('');
 $('name').textContent=s.label;
 $('source').textContent='Ролик '+String(s.source.clip).padStart(3,'0')+'   /   '+s.source.seconds.toFixed(2).replace('.',',')+' с   /   кадр '+s.source.frame_index;
 $('source').title=s.source.file;
 $('sourceNote').firstElementChild.textContent=$('source').textContent;
 [...$('list').children].forEach((el,i)=>el.setAttribute('aria-pressed',String(n===i)));
 const el=$('list').children[n],parent=$('list'),bounds=parent.getBoundingClientRect(),item=el.getBoundingClientRect();
 if(item.top<bounds.top||item.bottom>bounds.bottom)parent.scrollTop+=item.top-bounds.top-parent.clientHeight*.35;
 if(item.left<bounds.left||item.right>bounds.right)parent.scrollLeft+=item.left-bounds.left-8;
 if(custom)setBones(contentCount()===0);
 editor.init();setMode(mode,true);updatePanel();draw();
 $('dynamics').textContent=s.parts.length+' '+(s.parts.length===1?'тело':'тел')+'　·　'+(s.parts.length-1)+' шарниров';
 $('position').textContent=(n+1)+' / '+models.length;
 document.body.dataset.loaded=s.id;
}
models.forEach((m,i)=>{
 const b=document.createElement('button'),pic=document.createElement('img'),copy=document.createElement('span'),detail=document.createElement('small');
 pic.src=icons[i];pic.alt='';detail.textContent=m.style;copy.textContent=m.title;copy.append(detail);b.append(pic,copy);
 b.onclick=()=>choose(i);$('list').appendChild(b);
});
$('prev').onclick=()=>choose(idx-1);$('next').onclick=()=>choose(idx+1);
for(const b of document.querySelectorAll('button[data-scene]'))b.onclick=()=>setMode(b.dataset.scene);
$('restore').onclick=()=>{editor.apply(true);setMode('pose')};
$('mesh').onclick=()=>{showMesh=!showMesh;$('mesh').setAttribute('aria-pressed',String(showMesh));dirty++};

$('strength').oninput=e=>changeStrength(+e.target.value);
$('pause').onclick=()=>{paused=!paused;state()};
$('drop').onclick=()=>{if(mode==='rig'){setMode('pose');return}setMode('rig');puppet.drop();state()};
$('jump').onclick=()=>{setMode('rig');const sign=(++throws%2===1?1:-1),x=puppet.point('trunk')[0];puppet.impulse((460-x)/120+sign*1.15,-6,sign*2.1);paused=false;state()};
$('geo').onclick=()=>{dirty++;if(!showBones){setBones(true);colliders=true}else colliders=!colliders;state()};
$('gravity').oninput=e=>{const g=+e.target.value;world.setGravity(V(0,g));cloth.wake();dirty++;$('g').textContent=g.toFixed(1).replace('.',',');Object.values(puppet.bodies).forEach(b=>b.setAwake(true))};
document.addEventListener('keydown',e=>{
 if(document.body.dataset.room==='cast'||e.defaultPrevented||document.querySelector('dialog[open]')||!puppet||direct.key(e))return;
 if((e.code==='Space'||e.key==='Enter')&&['BUTTON','SUMMARY'].includes(e.target.tagName)&&e.target.matches(':focus-visible'))return;
 if(mode==='rig'&&e.code==='Space'){e.preventDefault();$('pause').click();return}
 if(mode==='rig'&&e.code==='KeyK'&&!e.metaKey&&!e.ctrlKey)setMode('pose');
 if(editor.shortcuts(e))return;
 if(e.ctrlKey||e.altKey||e.metaKey||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();choose(idx+(e.key==='ArrowRight'?1:-1))}
 if(e.key==='Escape')setMode('pose');
});
function output(o,label){
 saveAs(URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:'application/json'})),puppet.spec.id+'-'+label+'.json');
}
$('model').onclick=()=>output(puppet.spec,'rig');
$('save').onclick=()=>output({...puppet.snapshot(),pose:mode==='pose'?editor.pose:Pose.capture(puppet),mesh:cloth.save()},'pose');
// Resolve the first opaque texel in front-to-back order, including wings,
 // hair and hand-held items. The direct controller checks joint handles.
 const picker=document.createElement('canvas');picker.width=picker.height=1;
 const sample=picker.getContext('2d',{willReadFrequently:true});
 function hitLayer(x,y){
  for(let i=order.length-1;i>=0;i--){
    const id=order[i];if(!layers[id]?.visible)continue;
    sample.setTransform(1,0,0,1,0,0);sample.clearRect(0,0,1,1);
    sample.translate(.5-x,.5-y);
    RigSprites.draw(sample,puppet,layers,[id],springs);
    if(sample.getImageData(0,0,1,1).data[3]>48)return id;
  }
  return null;
 }
function hitSprite(x,y){const name=hitLayer(x,y);return name?byName(name)?.name:null}
function seg(x,y,u,v,color,width){
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
}
function dot(x,y,r,c,stroke=null){
 ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=c;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}
}
const back=document.createElement('canvas');back.width=1840;back.height=1300;
const bg=back.getContext('2d');bg.scale(2,2);
const gradient=bg.createRadialGradient(460,315,30,460,315,570);
gradient.addColorStop(0,'#f8f9ff');gradient.addColorStop(1,'#e1e4f5');bg.fillStyle=gradient;bg.fillRect(0,0,920,650);
for(let y=20;y<620;y+=25)for(let x=10;x<920;x+=25){bg.fillStyle=(x-10)%100===50&&(y-20)%100===0?'#c0c5da':'#d2d6ea';bg.fillRect(x,y,2,2)}
bg.fillStyle='#d6dbf0';bg.fillRect(0,620,920,30);bg.fillStyle='#a6b0ce';bg.fillRect(0,620,920,2);
for(let i=10;i<920;i+=25)bg.fillRect(i,622,1,(i-10)%100===50?14:6);
function partsPage(){
 const ids=keys.filter(k=>layers[k]);grid=[];
 const columns=ids.length<=16?4:5,n=Math.ceil(ids.length/columns),w=892/columns,h=610/Math.max(1,n);
 for(const [j,id] of ids.entries()){
  const x=14+j%columns*w+4,y=18+Math.floor(j/columns)*h+4,W=w-8,H=h-8;
  const item=layers[id],im=item.image,k=Math.min((W-14)/im.width,(H-36)/im.height);
  grid.push({x,y,w:W,h:H,id});
  ctx.fillStyle=slot()===id?'#d7ceff':'#ffffffcc';ctx.beginPath();ctx.roundRect(x,y,W,H,14);ctx.fill();
  ctx.strokeStyle=slot()===id?'#7461dc':'#c7cde4';ctx.lineWidth=slot()===id?2:1;ctx.stroke();
  ctx.globalAlpha=item.visible?1:.35;ctx.drawImage(im,x+(W-im.width*k)/2,y+(H-22-im.height*k)/2,im.width*k,im.height*k);ctx.globalAlpha=1;
  ctx.fillStyle='#353858';ctx.font='15px -apple-system,Arial,sans-serif';ctx.textAlign='center';ctx.fillText(human(id),x+W/2,y+H-9,W-10);
 }
}
function draw(){
 if(mode==='rig'||editor.playing)studioStage.follow();
 studioStage.start();ctx.lineCap='round';ctx.lineJoin='round';ctx.imageSmoothingQuality='high';
 if(mode==='source'){if(originalImage)ctx.drawImage(originalImage,box.ox,box.oy,720*box.scale,1280*box.scale);return}
 if(mode==='parts'){partsPage();return}
 const px=puppet.point('pelvis')[0],py=puppet.point('pelvis')[1],k=Math.max(.16,Math.min(1,(py-20)/490));
 ctx.save();ctx.translate(px,619);ctx.scale((100+44*k),11*k+4);
 const shadow=ctx.createRadialGradient(0,0,0,0,0,1);shadow.addColorStop(0,'rgba(58,59,110,'+(.2*k)+')');shadow.addColorStop(1,'rgba(58,59,110,0)');ctx.fillStyle=shadow;ctx.fillRect(-1,-1,2,2);ctx.restore();
 if(mode==='pose')editor.overlay(true);
 renderSkin(ctx);
 if(showMesh)drawNet();
 if(mode==='pose')editor.overlay();
 if(!showBones&&contentCount())return;
 const sc=puppet.scale;
 for(const p of puppet.spec.parts){
   const [x,y,a]=puppet.point(p.name),[u,v]=p.vector.map(z=>z*sc);
   let color=p.name.endsWith('_L')?'#1376c4':p.name.endsWith('_R')?'#df5424':'#7350da';
   if(puppet.selected===p.name)color='#ffee89';
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   if(colliders){
     ctx.fillStyle=color+'26';ctx.strokeStyle=color+'a6';ctx.lineWidth=1.6;
     ctx.beginPath();
     if(p.shape==='circle'){ctx.arc(u,v,p.radius*sc,0,Math.PI*2)}
     else{
       ctx.save();if(p.shape!=='hips')ctx.translate(u/2,v/2);ctx.rotate(Math.atan2(v,u));
       const w=(p.length+.20*p.width)*sc,h=p.width*sc;
       ctx.rect(-w/2,-h/2,w,h);ctx.restore();
     }
     ctx.fill();ctx.stroke();
     for(const q of p.support||[])dot(q.x*sc,q.y*sc,q.r*sc,color+'25',color+'a6');
   }
   if(p.shape==='hips')seg(-u/2,-v/2,u/2,v/2,color,5);
   else seg(0,0,u,v,color,5);
   if(p.name==='head')dot(u,v,6,'#141c2c',color);
   if(p.name==='trunk'){
    const b=puppet.spec.points;
    for(const k of ['shoulder_L','shoulder_R']){
      if(!b[k])continue;const [x1,y1]=b[k];seg(0,0,(x1-b.neck[0])*sc,(y1-b.neck[1])*sc,color,4)
    }
   }
   ctx.restore();
 }
 for(const j of puppet.joints){
   const q=j.hinge.getAnchorA();const est=puppet.spec.estimated.includes(j.part.start);
   dot(q.x*K,q.y*K,6.5,est?'#ff906e':'#e2fff7','#111724');
 }
 if(puppet.mouse){
  const m=puppet.mouse,pt=m.getTarget(),q=m.getAnchorB();ctx.setLineDash([4,7]);seg(pt.x*K,pt.y*K,q.x*K,q.y*K,'#ffe281',3);ctx.setLineDash([]);dot(pt.x*K,pt.y*K,8,'#ffe281');
 }
}
function drawNet(){
 ctx.save();
 const colors={chain:'#00876a',wing:'#087bb7',ear:'#008c78',hair:'#7546b3',hair_back:'#ad4786',tail:'#065fa1',braid:'#b35607',skirt:'#147e76'};
 for(const m of cloth.list){
  if(!layers[m.f.id]?.visible)continue;
  const stroke=colors[m.f.kind];
  ctx.beginPath();
  for(const e of m.edges){
   if(!e.a.active||!e.b.active)continue;
   ctx.moveTo(e.a.x,e.a.y);ctx.lineTo(e.b.x,e.b.y);
  }
  ctx.strokeStyle=stroke+(m.f.bind?'ee':'88');ctx.lineWidth=m.f.bind?2.4:1;ctx.stroke();
  for(const p of m.nodes){
   if(!p.active)continue;
   const rr=m.f.bind?4:p.w>.14?2.6:1.6;
   dot(p.x,p.y,rr,!p.w?'#ffe5a0':stroke);
  }
 }
 ctx.restore();
}
let oldVersion='';
function next(now){
 if(document.body.dataset.room==='cast'){ts=now;requestAnimationFrame(next);return}
 const elapsed=Math.min(.075,Math.max(0,(now-(ts||now))/1000));
 const playing=mode==='pose'&&editor.playing;
 const free=mode==='rig'&&!paused&&!puppet.held;
 let change=false;
 if(!paused&&(mode==='rig'||mode==='pose')){
  const dt=1/480;
  acc+=elapsed;
  while(acc>=dt){
   if(free){puppet.tick(dt);world.step(dt,16,12)}
   if(++tickNumber===4){
    tickNumber=0;
    if(playing)editor.step(dt*4);
    if(strength&&(free||playing||!cloth.sleeping)){
     cloth.step(dt*4,clothSettings());change=true;
    }
   }
   acc-=dt;
  }
  if(playing)editor.sync();
 }
 ts=now;
 const version=[mode,idx,paused,puppet.held,showBones,colliders,editToken,slot(),order.join(),editor.revision,dirty,...Object.values(layers).map(l=>[l.visible,...l.fit.p,...l.fit.q,l.fit.gain,l.fit.turn,l.fit.flip].join())].join('|');
 if(version!==oldVersion||change||(free&&Object.values(puppet.bodies).some(b=>b.isAwake()))){
  draw();oldVersion=version;
 }
 requestAnimationFrame(next);
}
function startEditor(){return choose(0).then(()=>{
 attachUI();editor.attach();direct.attach();
 // Timeline actions can always capture a pose directly from a fall.
 for(const el of [$('timeline'),$('tuneBar'),$('poseBar')])el.addEventListener('pointerdown',()=>{
  if(mode==='rig')setMode('pose');
 },true);
 requestAnimationFrame(next);
}).catch(err=>{$('help').textContent=err.message;globalThis.tact?.report(err.message);console.error(err)})}

;
/* MIT License

Copyright (c) 2023 Vanilagy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */
;
"use strict";
var Mp4Muxer = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __accessCheck = (obj, member, msg) => {
    if (!member.has(obj))
      throw TypeError("Cannot " + msg);
  };
  var __privateGet = (obj, member, getter) => {
    __accessCheck(obj, member, "read from private field");
    return getter ? getter.call(obj) : member.get(obj);
  };
  var __privateAdd = (obj, member, value) => {
    if (member.has(obj))
      throw TypeError("Cannot add the same private member more than once");
    member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  };
  var __privateSet = (obj, member, value, setter) => {
    __accessCheck(obj, member, "write to private field");
    setter ? setter.call(obj, value) : member.set(obj, value);
    return value;
  };
  var __privateWrapper = (obj, member, setter, getter) => ({
    set _(value) {
      __privateSet(obj, member, value, setter);
    },
    get _() {
      return __privateGet(obj, member, getter);
    }
  });
  var __privateMethod = (obj, member, method) => {
    __accessCheck(obj, member, "access private method");
    return method;
  };

  // src/index.ts
  var src_exports = {};
  __export(src_exports, {
    ArrayBufferTarget: () => ArrayBufferTarget,
    FileSystemWritableFileStreamTarget: () => FileSystemWritableFileStreamTarget,
    Muxer: () => Muxer,
    StreamTarget: () => StreamTarget
  });

  // src/misc.ts
  var bytes = new Uint8Array(8);
  var view = new DataView(bytes.buffer);
  var u8 = (value) => {
    return [(value % 256 + 256) % 256];
  };
  var u16 = (value) => {
    view.setUint16(0, value, false);
    return [bytes[0], bytes[1]];
  };
  var i16 = (value) => {
    view.setInt16(0, value, false);
    return [bytes[0], bytes[1]];
  };
  var u24 = (value) => {
    view.setUint32(0, value, false);
    return [bytes[1], bytes[2], bytes[3]];
  };
  var u32 = (value) => {
    view.setUint32(0, value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var i32 = (value) => {
    view.setInt32(0, value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var u64 = (value) => {
    view.setUint32(0, Math.floor(value / 2 ** 32), false);
    view.setUint32(4, value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7]];
  };
  var fixed_8_8 = (value) => {
    view.setInt16(0, 2 ** 8 * value, false);
    return [bytes[0], bytes[1]];
  };
  var fixed_16_16 = (value) => {
    view.setInt32(0, 2 ** 16 * value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var fixed_2_30 = (value) => {
    view.setInt32(0, 2 ** 30 * value, false);
    return [bytes[0], bytes[1], bytes[2], bytes[3]];
  };
  var ascii = (text, nullTerminated = false) => {
    let bytes2 = Array(text.length).fill(null).map((_, i) => text.charCodeAt(i));
    if (nullTerminated)
      bytes2.push(0);
    return bytes2;
  };
  var last = (arr) => {
    return arr && arr[arr.length - 1];
  };
  var lastPresentedSample = (samples) => {
    let result = void 0;
    for (let sample of samples) {
      if (!result || sample.presentationTimestamp > result.presentationTimestamp) {
        result = sample;
      }
    }
    return result;
  };
  var intoTimescale = (timeInSeconds, timescale, round = true) => {
    let value = timeInSeconds * timescale;
    return round ? Math.round(value) : value;
  };
  var rotationMatrix = (rotationInDegrees) => {
    let theta = rotationInDegrees * (Math.PI / 180);
    let cosTheta = Math.cos(theta);
    let sinTheta = Math.sin(theta);
    return [
      cosTheta,
      sinTheta,
      0,
      -sinTheta,
      cosTheta,
      0,
      0,
      0,
      1
    ];
  };
  var IDENTITY_MATRIX = rotationMatrix(0);
  var matrixToBytes = (matrix) => {
    return [
      fixed_16_16(matrix[0]),
      fixed_16_16(matrix[1]),
      fixed_2_30(matrix[2]),
      fixed_16_16(matrix[3]),
      fixed_16_16(matrix[4]),
      fixed_2_30(matrix[5]),
      fixed_16_16(matrix[6]),
      fixed_16_16(matrix[7]),
      fixed_2_30(matrix[8])
    ];
  };
  var deepClone = (x) => {
    if (!x)
      return x;
    if (typeof x !== "object")
      return x;
    if (Array.isArray(x))
      return x.map(deepClone);
    return Object.fromEntries(Object.entries(x).map(([key, value]) => [key, deepClone(value)]));
  };
  var isU32 = (value) => {
    return value >= 0 && value < 2 ** 32;
  };

  // src/box.ts
  var box = (type, contents, children) => ({
    type,
    contents: contents && new Uint8Array(contents.flat(10)),
    children
  });
  var fullBox = (type, version, flags, contents, children) => box(
    type,
    [u8(version), u24(flags), contents ?? []],
    children
  );
  var ftyp = (details) => {
    let minorVersion = 512;
    if (details.fragmented)
      return box("ftyp", [
        ascii("iso5"),
        // Major brand
        u32(minorVersion),
        // Minor version
        // Compatible brands
        ascii("iso5"),
        ascii("iso6"),
        ascii("mp41")
      ]);
    return box("ftyp", [
      ascii("isom"),
      // Major brand
      u32(minorVersion),
      // Minor version
      // Compatible brands
      ascii("isom"),
      details.holdsAvc ? ascii("avc1") : [],
      ascii("mp41")
    ]);
  };
  var mdat = (reserveLargeSize) => ({ type: "mdat", largeSize: reserveLargeSize });
  var free = (size) => ({ type: "free", size });
  var moov = (tracks, creationTime, fragmented = false) => box("moov", null, [
    mvhd(creationTime, tracks),
    ...tracks.map((x) => trak(x, creationTime)),
    fragmented ? mvex(tracks) : null
  ]);
  var mvhd = (creationTime, tracks) => {
    let duration = intoTimescale(Math.max(
      0,
      ...tracks.filter((x) => x.samples.length > 0).map((x) => {
        const lastSample = lastPresentedSample(x.samples);
        return lastSample.presentationTimestamp + lastSample.duration;
      })
    ), GLOBAL_TIMESCALE);
    let nextTrackId = Math.max(...tracks.map((x) => x.id)) + 1;
    let needsU64 = !isU32(creationTime) || !isU32(duration);
    let u32OrU64 = needsU64 ? u64 : u32;
    return fullBox("mvhd", +needsU64, 0, [
      u32OrU64(creationTime),
      // Creation time
      u32OrU64(creationTime),
      // Modification time
      u32(GLOBAL_TIMESCALE),
      // Timescale
      u32OrU64(duration),
      // Duration
      fixed_16_16(1),
      // Preferred rate
      fixed_8_8(1),
      // Preferred volume
      Array(10).fill(0),
      // Reserved
      matrixToBytes(IDENTITY_MATRIX),
      // Matrix
      Array(24).fill(0),
      // Pre-defined
      u32(nextTrackId)
      // Next track ID
    ]);
  };
  var trak = (track, creationTime) => box("trak", null, [
    tkhd(track, creationTime),
    mdia(track, creationTime)
  ]);
  var tkhd = (track, creationTime) => {
    let lastSample = lastPresentedSample(track.samples);
    let durationInGlobalTimescale = intoTimescale(
      lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0,
      GLOBAL_TIMESCALE
    );
    let needsU64 = !isU32(creationTime) || !isU32(durationInGlobalTimescale);
    let u32OrU64 = needsU64 ? u64 : u32;
    let matrix;
    if (track.info.type === "video") {
      matrix = typeof track.info.rotation === "number" ? rotationMatrix(track.info.rotation) : track.info.rotation;
    } else {
      matrix = IDENTITY_MATRIX;
    }
    return fullBox("tkhd", +needsU64, 3, [
      u32OrU64(creationTime),
      // Creation time
      u32OrU64(creationTime),
      // Modification time
      u32(track.id),
      // Track ID
      u32(0),
      // Reserved
      u32OrU64(durationInGlobalTimescale),
      // Duration
      Array(8).fill(0),
      // Reserved
      u16(0),
      // Layer
      u16(0),
      // Alternate group
      fixed_8_8(track.info.type === "audio" ? 1 : 0),
      // Volume
      u16(0),
      // Reserved
      matrixToBytes(matrix),
      // Matrix
      fixed_16_16(track.info.type === "video" ? track.info.width : 0),
      // Track width
      fixed_16_16(track.info.type === "video" ? track.info.height : 0)
      // Track height
    ]);
  };
  var mdia = (track, creationTime) => box("mdia", null, [
    mdhd(track, creationTime),
    hdlr(track.info.type === "video" ? "vide" : "soun"),
    minf(track)
  ]);
  var mdhd = (track, creationTime) => {
    let lastSample = lastPresentedSample(track.samples);
    let localDuration = intoTimescale(
      lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0,
      track.timescale
    );
    let needsU64 = !isU32(creationTime) || !isU32(localDuration);
    let u32OrU64 = needsU64 ? u64 : u32;
    return fullBox("mdhd", +needsU64, 0, [
      u32OrU64(creationTime),
      // Creation time
      u32OrU64(creationTime),
      // Modification time
      u32(track.timescale),
      // Timescale
      u32OrU64(localDuration),
      // Duration
      u16(21956),
      // Language ("und", undetermined)
      u16(0)
      // Quality
    ]);
  };
  var hdlr = (componentSubtype) => fullBox("hdlr", 0, 0, [
    ascii("mhlr"),
    // Component type
    ascii(componentSubtype),
    // Component subtype
    u32(0),
    // Component manufacturer
    u32(0),
    // Component flags
    u32(0),
    // Component flags mask
    ascii("mp4-muxer-hdlr", true)
    // Component name
  ]);
  var minf = (track) => box("minf", null, [
    track.info.type === "video" ? vmhd() : smhd(),
    dinf(),
    stbl(track)
  ]);
  var vmhd = () => fullBox("vmhd", 0, 1, [
    u16(0),
    // Graphics mode
    u16(0),
    // Opcolor R
    u16(0),
    // Opcolor G
    u16(0)
    // Opcolor B
  ]);
  var smhd = () => fullBox("smhd", 0, 0, [
    u16(0),
    // Balance
    u16(0)
    // Reserved
  ]);
  var dinf = () => box("dinf", null, [
    dref()
  ]);
  var dref = () => fullBox("dref", 0, 0, [
    u32(1)
    // Entry count
  ], [
    url()
  ]);
  var url = () => fullBox("url ", 0, 1);
  var stbl = (track) => {
    const needsCtts = track.compositionTimeOffsetTable.length > 1 || track.compositionTimeOffsetTable.some((x) => x.sampleCompositionTimeOffset !== 0);
    return box("stbl", null, [
      stsd(track),
      stts(track),
      stss(track),
      stsc(track),
      stsz(track),
      stco(track),
      needsCtts ? ctts(track) : null
    ]);
  };
  var stsd = (track) => fullBox("stsd", 0, 0, [
    u32(1)
    // Entry count
  ], [
    track.info.type === "video" ? videoSampleDescription(
      VIDEO_CODEC_TO_BOX_NAME[track.info.codec],
      track
    ) : soundSampleDescription(
      AUDIO_CODEC_TO_BOX_NAME[track.info.codec],
      track
    )
  ]);
  var videoSampleDescription = (compressionType, track) => box(compressionType, [
    Array(6).fill(0),
    // Reserved
    u16(1),
    // Data reference index
    u16(0),
    // Pre-defined
    u16(0),
    // Reserved
    Array(12).fill(0),
    // Pre-defined
    u16(track.info.width),
    // Width
    u16(track.info.height),
    // Height
    u32(4718592),
    // Horizontal resolution
    u32(4718592),
    // Vertical resolution
    u32(0),
    // Reserved
    u16(1),
    // Frame count
    Array(32).fill(0),
    // Compressor name
    u16(24),
    // Depth
    i16(65535)
    // Pre-defined
  ], [
    VIDEO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track),
    track.info.decoderConfig.colorSpace ? colr(track) : null
  ]);
  var COLOR_PRIMARIES_MAP = {
    "bt709": 1,
    // ITU-R BT.709
    "bt470bg": 5,
    // ITU-R BT.470BG
    "smpte170m": 6
    // ITU-R BT.601 525 - SMPTE 170M
  };
  var TRANSFER_CHARACTERISTICS_MAP = {
    "bt709": 1,
    // ITU-R BT.709
    "smpte170m": 6,
    // SMPTE 170M
    "iec61966-2-1": 13
    // IEC 61966-2-1
  };
  var MATRIX_COEFFICIENTS_MAP = {
    "rgb": 0,
    // Identity
    "bt709": 1,
    // ITU-R BT.709
    "bt470bg": 5,
    // ITU-R BT.470BG
    "smpte170m": 6
    // SMPTE 170M
  };
  var colr = (track) => box("colr", [
    ascii("nclx"),
    // Colour type
    u16(COLOR_PRIMARIES_MAP[track.info.decoderConfig.colorSpace.primaries]),
    // Colour primaries
    u16(TRANSFER_CHARACTERISTICS_MAP[track.info.decoderConfig.colorSpace.transfer]),
    // Transfer characteristics
    u16(MATRIX_COEFFICIENTS_MAP[track.info.decoderConfig.colorSpace.matrix]),
    // Matrix coefficients
    u8((track.info.decoderConfig.colorSpace.fullRange ? 1 : 0) << 7)
    // Full range flag
  ]);
  var avcC = (track) => track.info.decoderConfig && box("avcC", [
    // For AVC, description is an AVCDecoderConfigurationRecord, so nothing else to do here
    ...new Uint8Array(track.info.decoderConfig.description)
  ]);
  var hvcC = (track) => track.info.decoderConfig && box("hvcC", [
    // For HEVC, description is a HEVCDecoderConfigurationRecord, so nothing else to do here
    ...new Uint8Array(track.info.decoderConfig.description)
  ]);
  var vpcC = (track) => {
    if (!track.info.decoderConfig) {
      return null;
    }
    let decoderConfig = track.info.decoderConfig;
    if (!decoderConfig.colorSpace) {
      throw new Error(`'colorSpace' is required in the decoder config for VP9.`);
    }
    let parts = decoderConfig.codec.split(".");
    let profile = Number(parts[1]);
    let level = Number(parts[2]);
    let bitDepth = Number(parts[3]);
    let chromaSubsampling = 0;
    let thirdByte = (bitDepth << 4) + (chromaSubsampling << 1) + Number(decoderConfig.colorSpace.fullRange);
    let colourPrimaries = 2;
    let transferCharacteristics = 2;
    let matrixCoefficients = 2;
    return fullBox("vpcC", 1, 0, [
      u8(profile),
      // Profile
      u8(level),
      // Level
      u8(thirdByte),
      // Bit depth, chroma subsampling, full range
      u8(colourPrimaries),
      // Colour primaries
      u8(transferCharacteristics),
      // Transfer characteristics
      u8(matrixCoefficients),
      // Matrix coefficients
      u16(0)
      // Codec initialization data size
    ]);
  };
  var av1C = () => {
    let marker = 1;
    let version = 1;
    let firstByte = (marker << 7) + version;
    return box("av1C", [
      firstByte,
      0,
      0,
      0
    ]);
  };
  var soundSampleDescription = (compressionType, track) => box(compressionType, [
    Array(6).fill(0),
    // Reserved
    u16(1),
    // Data reference index
    u16(0),
    // Version
    u16(0),
    // Revision level
    u32(0),
    // Vendor
    u16(track.info.numberOfChannels),
    // Number of channels
    u16(16),
    // Sample size (bits)
    u16(0),
    // Compression ID
    u16(0),
    // Packet size
    fixed_16_16(track.info.sampleRate)
    // Sample rate
  ], [
    AUDIO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track)
  ]);
  var esds = (track) => {
    let description = new Uint8Array(track.info.decoderConfig.description);
    return fullBox("esds", 0, 0, [
      // https://stackoverflow.com/a/54803118
      u32(58753152),
      // TAG(3) = Object Descriptor ([2])
      u8(32 + description.byteLength),
      // length of this OD (which includes the next 2 tags)
      u16(1),
      // ES_ID = 1
      u8(0),
      // flags etc = 0
      u32(75530368),
      // TAG(4) = ES Descriptor ([2]) embedded in above OD
      u8(18 + description.byteLength),
      // length of this ESD
      u8(64),
      // MPEG-4 Audio
      u8(21),
      // stream type(6bits)=5 audio, flags(2bits)=1
      u24(0),
      // 24bit buffer size
      u32(130071),
      // max bitrate
      u32(130071),
      // avg bitrate
      u32(92307584),
      // TAG(5) = ASC ([2],[3]) embedded in above OD
      u8(description.byteLength),
      // length
      ...description,
      u32(109084800),
      // TAG(6)
      u8(1),
      // length
      u8(2)
      // data
    ]);
  };
  var dOps = (track) => {
    let preskip = 3840;
    let gain = 0;
    const description = track.info.decoderConfig?.description;
    if (description) {
      if (description.byteLength < 18) {
        throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");
      }
      const view2 = ArrayBuffer.isView(description) ? new DataView(description.buffer, description.byteOffset, description.byteLength) : new DataView(description);
      preskip = view2.getUint16(10, true);
      gain = view2.getInt16(14, true);
    }
    return box("dOps", [
      u8(0),
      // Version
      u8(track.info.numberOfChannels),
      // OutputChannelCount
      u16(preskip),
      u32(track.info.sampleRate),
      // InputSampleRate
      fixed_8_8(gain),
      // OutputGain
      u8(0)
      // ChannelMappingFamily
    ]);
  };
  var stts = (track) => {
    return fullBox("stts", 0, 0, [
      u32(track.timeToSampleTable.length),
      // Number of entries
      track.timeToSampleTable.map((x) => [
        // Time-to-sample table
        u32(x.sampleCount),
        // Sample count
        u32(x.sampleDelta)
        // Sample duration
      ])
    ]);
  };
  var stss = (track) => {
    if (track.samples.every((x) => x.type === "key"))
      return null;
    let keySamples = [...track.samples.entries()].filter(([, sample]) => sample.type === "key");
    return fullBox("stss", 0, 0, [
      u32(keySamples.length),
      // Number of entries
      keySamples.map(([index]) => u32(index + 1))
      // Sync sample table
    ]);
  };
  var stsc = (track) => {
    return fullBox("stsc", 0, 0, [
      u32(track.compactlyCodedChunkTable.length),
      // Number of entries
      track.compactlyCodedChunkTable.map((x) => [
        // Sample-to-chunk table
        u32(x.firstChunk),
        // First chunk
        u32(x.samplesPerChunk),
        // Samples per chunk
        u32(1)
        // Sample description index
      ])
    ]);
  };
  var stsz = (track) => fullBox("stsz", 0, 0, [
    u32(0),
    // Sample size (0 means non-constant size)
    u32(track.samples.length),
    // Number of entries
    track.samples.map((x) => u32(x.size))
    // Sample size table
  ]);
  var stco = (track) => {
    if (track.finalizedChunks.length > 0 && last(track.finalizedChunks).offset >= 2 ** 32) {
      return fullBox("co64", 0, 0, [
        u32(track.finalizedChunks.length),
        // Number of entries
        track.finalizedChunks.map((x) => u64(x.offset))
        // Chunk offset table
      ]);
    }
    return fullBox("stco", 0, 0, [
      u32(track.finalizedChunks.length),
      // Number of entries
      track.finalizedChunks.map((x) => u32(x.offset))
      // Chunk offset table
    ]);
  };
  var ctts = (track) => {
    return fullBox("ctts", 0, 0, [
      u32(track.compositionTimeOffsetTable.length),
      // Number of entries
      track.compositionTimeOffsetTable.map((x) => [
        // Time-to-sample table
        u32(x.sampleCount),
        // Sample count
        u32(x.sampleCompositionTimeOffset)
        // Sample offset
      ])
    ]);
  };
  var mvex = (tracks) => {
    return box("mvex", null, tracks.map(trex));
  };
  var trex = (track) => {
    return fullBox("trex", 0, 0, [
      u32(track.id),
      // Track ID
      u32(1),
      // Default sample description index
      u32(0),
      // Default sample duration
      u32(0),
      // Default sample size
      u32(0)
      // Default sample flags
    ]);
  };
  var moof = (sequenceNumber, tracks) => {
    return box("moof", null, [
      mfhd(sequenceNumber),
      ...tracks.map(traf)
    ]);
  };
  var mfhd = (sequenceNumber) => {
    return fullBox("mfhd", 0, 0, [
      u32(sequenceNumber)
      // Sequence number
    ]);
  };
  var fragmentSampleFlags = (sample) => {
    let byte1 = 0;
    let byte2 = 0;
    let byte3 = 0;
    let byte4 = 0;
    let sampleIsDifferenceSample = sample.type === "delta";
    byte2 |= +sampleIsDifferenceSample;
    if (sampleIsDifferenceSample) {
      byte1 |= 1;
    } else {
      byte1 |= 2;
    }
    return byte1 << 24 | byte2 << 16 | byte3 << 8 | byte4;
  };
  var traf = (track) => {
    return box("traf", null, [
      tfhd(track),
      tfdt(track),
      trun(track)
    ]);
  };
  var tfhd = (track) => {
    let tfFlags = 0;
    tfFlags |= 8;
    tfFlags |= 16;
    tfFlags |= 32;
    tfFlags |= 131072;
    let referenceSample = track.currentChunk.samples[1] ?? track.currentChunk.samples[0];
    let referenceSampleInfo = {
      duration: referenceSample.timescaleUnitsToNextSample,
      size: referenceSample.size,
      flags: fragmentSampleFlags(referenceSample)
    };
    return fullBox("tfhd", 0, tfFlags, [
      u32(track.id),
      // Track ID
      u32(referenceSampleInfo.duration),
      // Default sample duration
      u32(referenceSampleInfo.size),
      // Default sample size
      u32(referenceSampleInfo.flags)
      // Default sample flags
    ]);
  };
  var tfdt = (track) => {
    return fullBox("tfdt", 1, 0, [
      u64(intoTimescale(track.currentChunk.startTimestamp, track.timescale))
      // Base Media Decode Time
    ]);
  };
  var trun = (track) => {
    let allSampleDurations = track.currentChunk.samples.map((x) => x.timescaleUnitsToNextSample);
    let allSampleSizes = track.currentChunk.samples.map((x) => x.size);
    let allSampleFlags = track.currentChunk.samples.map(fragmentSampleFlags);
    let allSampleCompositionTimeOffsets = track.currentChunk.samples.map((x) => intoTimescale(x.presentationTimestamp - x.decodeTimestamp, track.timescale));
    let uniqueSampleDurations = new Set(allSampleDurations);
    let uniqueSampleSizes = new Set(allSampleSizes);
    let uniqueSampleFlags = new Set(allSampleFlags);
    let uniqueSampleCompositionTimeOffsets = new Set(allSampleCompositionTimeOffsets);
    let firstSampleFlagsPresent = uniqueSampleFlags.size === 2 && allSampleFlags[0] !== allSampleFlags[1];
    let sampleDurationPresent = uniqueSampleDurations.size > 1;
    let sampleSizePresent = uniqueSampleSizes.size > 1;
    let sampleFlagsPresent = !firstSampleFlagsPresent && uniqueSampleFlags.size > 1;
    let sampleCompositionTimeOffsetsPresent = uniqueSampleCompositionTimeOffsets.size > 1 || [...uniqueSampleCompositionTimeOffsets].some((x) => x !== 0);
    let flags = 0;
    flags |= 1;
    flags |= 4 * +firstSampleFlagsPresent;
    flags |= 256 * +sampleDurationPresent;
    flags |= 512 * +sampleSizePresent;
    flags |= 1024 * +sampleFlagsPresent;
    flags |= 2048 * +sampleCompositionTimeOffsetsPresent;
    return fullBox("trun", 1, flags, [
      u32(track.currentChunk.samples.length),
      // Sample count
      u32(track.currentChunk.offset - track.currentChunk.moofOffset || 0),
      // Data offset
      firstSampleFlagsPresent ? u32(allSampleFlags[0]) : [],
      track.currentChunk.samples.map((_, i) => [
        sampleDurationPresent ? u32(allSampleDurations[i]) : [],
        // Sample duration
        sampleSizePresent ? u32(allSampleSizes[i]) : [],
        // Sample size
        sampleFlagsPresent ? u32(allSampleFlags[i]) : [],
        // Sample flags
        // Sample composition time offsets
        sampleCompositionTimeOffsetsPresent ? i32(allSampleCompositionTimeOffsets[i]) : []
      ])
    ]);
  };
  var mfra = (tracks) => {
    return box("mfra", null, [
      ...tracks.map(tfra),
      mfro()
    ]);
  };
  var tfra = (track, trackIndex) => {
    let version = 1;
    return fullBox("tfra", version, 0, [
      u32(track.id),
      // Track ID
      u32(63),
      // This specifies that traf number, trun number and sample number are 32-bit ints
      u32(track.finalizedChunks.length),
      // Number of entries
      track.finalizedChunks.map((chunk) => [
        u64(intoTimescale(chunk.startTimestamp, track.timescale)),
        // Time
        u64(chunk.moofOffset),
        // moof offset
        u32(trackIndex + 1),
        // traf number
        u32(1),
        // trun number
        u32(1)
        // Sample number
      ])
    ]);
  };
  var mfro = () => {
    return fullBox("mfro", 0, 0, [
      // This value needs to be overwritten manually from the outside, where the actual size of the enclosing mfra box
      // is known
      u32(0)
      // Size
    ]);
  };
  var VIDEO_CODEC_TO_BOX_NAME = {
    "avc": "avc1",
    "hevc": "hvc1",
    "vp9": "vp09",
    "av1": "av01"
  };
  var VIDEO_CODEC_TO_CONFIGURATION_BOX = {
    "avc": avcC,
    "hevc": hvcC,
    "vp9": vpcC,
    "av1": av1C
  };
  var AUDIO_CODEC_TO_BOX_NAME = {
    "aac": "mp4a",
    "opus": "Opus"
  };
  var AUDIO_CODEC_TO_CONFIGURATION_BOX = {
    "aac": esds,
    "opus": dOps
  };

  // src/target.ts
  var isTarget = Symbol("isTarget");
  var Target = class {
  };
  isTarget;
  var ArrayBufferTarget = class extends Target {
    constructor() {
      super(...arguments);
      this.buffer = null;
    }
  };
  var StreamTarget = class extends Target {
    constructor(options) {
      super();
      this.options = options;
      if (typeof options !== "object") {
        throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");
      }
      if (options.onData) {
        if (typeof options.onData !== "function") {
          throw new TypeError("options.onData, when provided, must be a function.");
        }
        if (options.onData.length < 2) {
          throw new TypeError(
            "options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs."
          );
        }
      }
      if (options.chunked !== void 0 && typeof options.chunked !== "boolean") {
        throw new TypeError("options.chunked, when provided, must be a boolean.");
      }
      if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize < 1024)) {
        throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.");
      }
    }
  };
  var FileSystemWritableFileStreamTarget = class extends Target {
    constructor(stream, options) {
      super();
      this.stream = stream;
      this.options = options;
      if (!(stream instanceof FileSystemWritableFileStream)) {
        throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");
      }
      if (options !== void 0 && typeof options !== "object") {
        throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");
      }
      if (options) {
        if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize <= 0)) {
          throw new TypeError("options.chunkSize, when provided, must be a positive integer");
        }
      }
    }
  };

  // src/writer.ts
  var _helper, _helperView;
  var Writer = class {
    constructor() {
      this.pos = 0;
      __privateAdd(this, _helper, new Uint8Array(8));
      __privateAdd(this, _helperView, new DataView(__privateGet(this, _helper).buffer));
      /**
       * Stores the position from the start of the file to where boxes elements have been written. This is used to
       * rewrite/edit elements that were already added before, and to measure sizes of things.
       */
      this.offsets = /* @__PURE__ */ new WeakMap();
    }
    /** Sets the current position for future writes to a new one. */
    seek(newPos) {
      this.pos = newPos;
    }
    writeU32(value) {
      __privateGet(this, _helperView).setUint32(0, value, false);
      this.write(__privateGet(this, _helper).subarray(0, 4));
    }
    writeU64(value) {
      __privateGet(this, _helperView).setUint32(0, Math.floor(value / 2 ** 32), false);
      __privateGet(this, _helperView).setUint32(4, value, false);
      this.write(__privateGet(this, _helper).subarray(0, 8));
    }
    writeAscii(text) {
      for (let i = 0; i < text.length; i++) {
        __privateGet(this, _helperView).setUint8(i % 8, text.charCodeAt(i));
        if (i % 8 === 7)
          this.write(__privateGet(this, _helper));
      }
      if (text.length % 8 !== 0) {
        this.write(__privateGet(this, _helper).subarray(0, text.length % 8));
      }
    }
    writeBox(box2) {
      this.offsets.set(box2, this.pos);
      if (box2.contents && !box2.children) {
        this.writeBoxHeader(box2, box2.size ?? box2.contents.byteLength + 8);
        this.write(box2.contents);
      } else {
        let startPos = this.pos;
        this.writeBoxHeader(box2, 0);
        if (box2.contents)
          this.write(box2.contents);
        if (box2.children) {
          for (let child of box2.children)
            if (child)
              this.writeBox(child);
        }
        let endPos = this.pos;
        let size = box2.size ?? endPos - startPos;
        this.seek(startPos);
        this.writeBoxHeader(box2, size);
        this.seek(endPos);
      }
    }
    writeBoxHeader(box2, size) {
      this.writeU32(box2.largeSize ? 1 : size);
      this.writeAscii(box2.type);
      if (box2.largeSize)
        this.writeU64(size);
    }
    measureBoxHeader(box2) {
      return 8 + (box2.largeSize ? 8 : 0);
    }
    patchBox(box2) {
      let endPos = this.pos;
      this.seek(this.offsets.get(box2));
      this.writeBox(box2);
      this.seek(endPos);
    }
    measureBox(box2) {
      if (box2.contents && !box2.children) {
        let headerSize = this.measureBoxHeader(box2);
        return headerSize + box2.contents.byteLength;
      } else {
        let result = this.measureBoxHeader(box2);
        if (box2.contents)
          result += box2.contents.byteLength;
        if (box2.children) {
          for (let child of box2.children)
            if (child)
              result += this.measureBox(child);
        }
        return result;
      }
    }
  };
  _helper = new WeakMap();
  _helperView = new WeakMap();
  var _target, _buffer, _bytes, _maxPos, _ensureSize, ensureSize_fn;
  var ArrayBufferTargetWriter = class extends Writer {
    constructor(target) {
      super();
      __privateAdd(this, _ensureSize);
      __privateAdd(this, _target, void 0);
      __privateAdd(this, _buffer, new ArrayBuffer(2 ** 16));
      __privateAdd(this, _bytes, new Uint8Array(__privateGet(this, _buffer)));
      __privateAdd(this, _maxPos, 0);
      __privateSet(this, _target, target);
    }
    write(data) {
      __privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos + data.byteLength);
      __privateGet(this, _bytes).set(data, this.pos);
      this.pos += data.byteLength;
      __privateSet(this, _maxPos, Math.max(__privateGet(this, _maxPos), this.pos));
    }
    finalize() {
      __privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos);
      __privateGet(this, _target).buffer = __privateGet(this, _buffer).slice(0, Math.max(__privateGet(this, _maxPos), this.pos));
    }
  };
  _target = new WeakMap();
  _buffer = new WeakMap();
  _bytes = new WeakMap();
  _maxPos = new WeakMap();
  _ensureSize = new WeakSet();
  ensureSize_fn = function(size) {
    let newLength = __privateGet(this, _buffer).byteLength;
    while (newLength < size)
      newLength *= 2;
    if (newLength === __privateGet(this, _buffer).byteLength)
      return;
    let newBuffer = new ArrayBuffer(newLength);
    let newBytes = new Uint8Array(newBuffer);
    newBytes.set(__privateGet(this, _bytes), 0);
    __privateSet(this, _buffer, newBuffer);
    __privateSet(this, _bytes, newBytes);
  };
  var DEFAULT_CHUNK_SIZE = 2 ** 24;
  var MAX_CHUNKS_AT_ONCE = 2;
  var _target2, _sections, _chunked, _chunkSize, _chunks, _writeDataIntoChunks, writeDataIntoChunks_fn, _insertSectionIntoChunk, insertSectionIntoChunk_fn, _createChunk, createChunk_fn, _flushChunks, flushChunks_fn;
  var StreamTargetWriter = class extends Writer {
    constructor(target) {
      super();
      __privateAdd(this, _writeDataIntoChunks);
      __privateAdd(this, _insertSectionIntoChunk);
      __privateAdd(this, _createChunk);
      __privateAdd(this, _flushChunks);
      __privateAdd(this, _target2, void 0);
      __privateAdd(this, _sections, []);
      __privateAdd(this, _chunked, void 0);
      __privateAdd(this, _chunkSize, void 0);
      /**
       * The data is divided up into fixed-size chunks, whose contents are first filled in RAM and then flushed out.
       * A chunk is flushed if all of its contents have been written.
       */
      __privateAdd(this, _chunks, []);
      __privateSet(this, _target2, target);
      __privateSet(this, _chunked, target.options?.chunked ?? false);
      __privateSet(this, _chunkSize, target.options?.chunkSize ?? DEFAULT_CHUNK_SIZE);
    }
    write(data) {
      __privateGet(this, _sections).push({
        data: data.slice(),
        start: this.pos
      });
      this.pos += data.byteLength;
    }
    flush() {
      if (__privateGet(this, _sections).length === 0)
        return;
      let chunks = [];
      let sorted = [...__privateGet(this, _sections)].sort((a, b) => a.start - b.start);
      chunks.push({
        start: sorted[0].start,
        size: sorted[0].data.byteLength
      });
      for (let i = 1; i < sorted.length; i++) {
        let lastChunk = chunks[chunks.length - 1];
        let section = sorted[i];
        if (section.start <= lastChunk.start + lastChunk.size) {
          lastChunk.size = Math.max(lastChunk.size, section.start + section.data.byteLength - lastChunk.start);
        } else {
          chunks.push({
            start: section.start,
            size: section.data.byteLength
          });
        }
      }
      for (let chunk of chunks) {
        chunk.data = new Uint8Array(chunk.size);
        for (let section of __privateGet(this, _sections)) {
          if (chunk.start <= section.start && section.start < chunk.start + chunk.size) {
            chunk.data.set(section.data, section.start - chunk.start);
          }
        }
        if (__privateGet(this, _chunked)) {
          __privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, chunk.data, chunk.start);
          __privateMethod(this, _flushChunks, flushChunks_fn).call(this);
        } else {
          __privateGet(this, _target2).options.onData?.(chunk.data, chunk.start);
        }
      }
      __privateGet(this, _sections).length = 0;
    }
    finalize() {
      if (__privateGet(this, _chunked)) {
        __privateMethod(this, _flushChunks, flushChunks_fn).call(this, true);
      }
    }
  };
  _target2 = new WeakMap();
  _sections = new WeakMap();
  _chunked = new WeakMap();
  _chunkSize = new WeakMap();
  _chunks = new WeakMap();
  _writeDataIntoChunks = new WeakSet();
  writeDataIntoChunks_fn = function(data, position) {
    let chunkIndex = __privateGet(this, _chunks).findIndex((x) => x.start <= position && position < x.start + __privateGet(this, _chunkSize));
    if (chunkIndex === -1)
      chunkIndex = __privateMethod(this, _createChunk, createChunk_fn).call(this, position);
    let chunk = __privateGet(this, _chunks)[chunkIndex];
    let relativePosition = position - chunk.start;
    let toWrite = data.subarray(0, Math.min(__privateGet(this, _chunkSize) - relativePosition, data.byteLength));
    chunk.data.set(toWrite, relativePosition);
    let section = {
      start: relativePosition,
      end: relativePosition + toWrite.byteLength
    };
    __privateMethod(this, _insertSectionIntoChunk, insertSectionIntoChunk_fn).call(this, chunk, section);
    if (chunk.written[0].start === 0 && chunk.written[0].end === __privateGet(this, _chunkSize)) {
      chunk.shouldFlush = true;
    }
    if (__privateGet(this, _chunks).length > MAX_CHUNKS_AT_ONCE) {
      for (let i = 0; i < __privateGet(this, _chunks).length - 1; i++) {
        __privateGet(this, _chunks)[i].shouldFlush = true;
      }
      __privateMethod(this, _flushChunks, flushChunks_fn).call(this);
    }
    if (toWrite.byteLength < data.byteLength) {
      __privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, data.subarray(toWrite.byteLength), position + toWrite.byteLength);
    }
  };
  _insertSectionIntoChunk = new WeakSet();
  insertSectionIntoChunk_fn = function(chunk, section) {
    let low = 0;
    let high = chunk.written.length - 1;
    let index = -1;
    while (low <= high) {
      let mid = Math.floor(low + (high - low + 1) / 2);
      if (chunk.written[mid].start <= section.start) {
        low = mid + 1;
        index = mid;
      } else {
        high = mid - 1;
      }
    }
    chunk.written.splice(index + 1, 0, section);
    if (index === -1 || chunk.written[index].end < section.start)
      index++;
    while (index < chunk.written.length - 1 && chunk.written[index].end >= chunk.written[index + 1].start) {
      chunk.written[index].end = Math.max(chunk.written[index].end, chunk.written[index + 1].end);
      chunk.written.splice(index + 1, 1);
    }
  };
  _createChunk = new WeakSet();
  createChunk_fn = function(includesPosition) {
    let start = Math.floor(includesPosition / __privateGet(this, _chunkSize)) * __privateGet(this, _chunkSize);
    let chunk = {
      start,
      data: new Uint8Array(__privateGet(this, _chunkSize)),
      written: [],
      shouldFlush: false
    };
    __privateGet(this, _chunks).push(chunk);
    __privateGet(this, _chunks).sort((a, b) => a.start - b.start);
    return __privateGet(this, _chunks).indexOf(chunk);
  };
  _flushChunks = new WeakSet();
  flushChunks_fn = function(force = false) {
    for (let i = 0; i < __privateGet(this, _chunks).length; i++) {
      let chunk = __privateGet(this, _chunks)[i];
      if (!chunk.shouldFlush && !force)
        continue;
      for (let section of chunk.written) {
        __privateGet(this, _target2).options.onData?.(
          chunk.data.subarray(section.start, section.end),
          chunk.start + section.start
        );
      }
      __privateGet(this, _chunks).splice(i--, 1);
    }
  };
  var FileSystemWritableFileStreamTargetWriter = class extends StreamTargetWriter {
    constructor(target) {
      super(new StreamTarget({
        onData: (data, position) => target.stream.write({
          type: "write",
          data,
          position
        }),
        chunked: true,
        chunkSize: target.options?.chunkSize
      }));
    }
  };

  // src/muxer.ts
  var GLOBAL_TIMESCALE = 1e3;
  var SUPPORTED_VIDEO_CODECS = ["avc", "hevc", "vp9", "av1"];
  var SUPPORTED_AUDIO_CODECS = ["aac", "opus"];
  var TIMESTAMP_OFFSET = 2082844800;
  var FIRST_TIMESTAMP_BEHAVIORS = ["strict", "offset", "cross-track-offset"];
  var _options, _writer, _ftypSize, _mdat, _videoTrack, _audioTrack, _creationTime, _finalizedChunks, _nextFragmentNumber, _videoSampleQueue, _audioSampleQueue, _finalized, _validateOptions, validateOptions_fn, _writeHeader, writeHeader_fn, _computeMoovSizeUpperBound, computeMoovSizeUpperBound_fn, _prepareTracks, prepareTracks_fn, _generateMpeg4AudioSpecificConfig, generateMpeg4AudioSpecificConfig_fn, _createSampleForTrack, createSampleForTrack_fn, _addSampleToTrack, addSampleToTrack_fn, _validateTimestamp, validateTimestamp_fn, _finalizeCurrentChunk, finalizeCurrentChunk_fn, _finalizeFragment, finalizeFragment_fn, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn, _ensureNotFinalized, ensureNotFinalized_fn;
  var Muxer = class {
    constructor(options) {
      __privateAdd(this, _validateOptions);
      __privateAdd(this, _writeHeader);
      __privateAdd(this, _computeMoovSizeUpperBound);
      __privateAdd(this, _prepareTracks);
      // https://wiki.multimedia.cx/index.php/MPEG-4_Audio
      __privateAdd(this, _generateMpeg4AudioSpecificConfig);
      __privateAdd(this, _createSampleForTrack);
      __privateAdd(this, _addSampleToTrack);
      __privateAdd(this, _validateTimestamp);
      __privateAdd(this, _finalizeCurrentChunk);
      __privateAdd(this, _finalizeFragment);
      __privateAdd(this, _maybeFlushStreamingTargetWriter);
      __privateAdd(this, _ensureNotFinalized);
      __privateAdd(this, _options, void 0);
      __privateAdd(this, _writer, void 0);
      __privateAdd(this, _ftypSize, void 0);
      __privateAdd(this, _mdat, void 0);
      __privateAdd(this, _videoTrack, null);
      __privateAdd(this, _audioTrack, null);
      __privateAdd(this, _creationTime, Math.floor(Date.now() / 1e3) + TIMESTAMP_OFFSET);
      __privateAdd(this, _finalizedChunks, []);
      // Fields for fragmented MP4:
      __privateAdd(this, _nextFragmentNumber, 1);
      __privateAdd(this, _videoSampleQueue, []);
      __privateAdd(this, _audioSampleQueue, []);
      __privateAdd(this, _finalized, false);
      __privateMethod(this, _validateOptions, validateOptions_fn).call(this, options);
      options.video = deepClone(options.video);
      options.audio = deepClone(options.audio);
      options.fastStart = deepClone(options.fastStart);
      this.target = options.target;
      __privateSet(this, _options, {
        firstTimestampBehavior: "strict",
        ...options
      });
      if (options.target instanceof ArrayBufferTarget) {
        __privateSet(this, _writer, new ArrayBufferTargetWriter(options.target));
      } else if (options.target instanceof StreamTarget) {
        __privateSet(this, _writer, new StreamTargetWriter(options.target));
      } else if (options.target instanceof FileSystemWritableFileStreamTarget) {
        __privateSet(this, _writer, new FileSystemWritableFileStreamTargetWriter(options.target));
      } else {
        throw new Error(`Invalid target: ${options.target}`);
      }
      __privateMethod(this, _prepareTracks, prepareTracks_fn).call(this);
      __privateMethod(this, _writeHeader, writeHeader_fn).call(this);
    }
    addVideoChunk(sample, meta, timestamp, compositionTimeOffset) {
      if (!(sample instanceof EncodedVideoChunk)) {
        throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");
      }
      if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) {
        throw new TypeError(
          "addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number."
        );
      }
      if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) {
        throw new TypeError(
          "addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number."
        );
      }
      let data = new Uint8Array(sample.byteLength);
      sample.copyTo(data);
      this.addVideoChunkRaw(
        data,
        sample.type,
        timestamp ?? sample.timestamp,
        sample.duration,
        meta,
        compositionTimeOffset
      );
    }
    addVideoChunkRaw(data, type, timestamp, duration, meta, compositionTimeOffset) {
      if (!(data instanceof Uint8Array)) {
        throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");
      }
      if (type !== "key" && type !== "delta") {
        throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");
      }
      if (!Number.isFinite(timestamp) || timestamp < 0) {
        throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");
      }
      if (!Number.isFinite(duration) || duration < 0) {
        throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");
      }
      if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) {
        throw new TypeError(
          "addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number."
        );
      }
      __privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
      if (!__privateGet(this, _options).video)
        throw new Error("No video track declared.");
      if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _videoTrack).samples.length === __privateGet(this, _options).fastStart.expectedVideoChunks) {
        throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${__privateGet(this, _options).fastStart.expectedVideoChunks}).`);
      }
      let videoSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _videoTrack), data, type, timestamp, duration, meta, compositionTimeOffset);
      if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _audioTrack)) {
        while (__privateGet(this, _audioSampleQueue).length > 0 && __privateGet(this, _audioSampleQueue)[0].decodeTimestamp <= videoSample.decodeTimestamp) {
          let audioSample = __privateGet(this, _audioSampleQueue).shift();
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
        }
        if (videoSample.decodeTimestamp <= __privateGet(this, _audioTrack).lastDecodeTimestamp) {
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
        } else {
          __privateGet(this, _videoSampleQueue).push(videoSample);
        }
      } else {
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
      }
    }
    addAudioChunk(sample, meta, timestamp) {
      if (!(sample instanceof EncodedAudioChunk)) {
        throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");
      }
      if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) {
        throw new TypeError(
          "addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number."
        );
      }
      let data = new Uint8Array(sample.byteLength);
      sample.copyTo(data);
      this.addAudioChunkRaw(data, sample.type, timestamp ?? sample.timestamp, sample.duration, meta);
    }
    addAudioChunkRaw(data, type, timestamp, duration, meta) {
      if (!(data instanceof Uint8Array)) {
        throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");
      }
      if (type !== "key" && type !== "delta") {
        throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");
      }
      if (!Number.isFinite(timestamp) || timestamp < 0) {
        throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");
      }
      if (!Number.isFinite(duration) || duration < 0) {
        throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");
      }
      if (meta && typeof meta !== "object") {
        throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");
      }
      __privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
      if (!__privateGet(this, _options).audio)
        throw new Error("No audio track declared.");
      if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _audioTrack).samples.length === __privateGet(this, _options).fastStart.expectedAudioChunks) {
        throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${__privateGet(this, _options).fastStart.expectedAudioChunks}).`);
      }
      let audioSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _audioTrack), data, type, timestamp, duration, meta);
      if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _videoTrack)) {
        while (__privateGet(this, _videoSampleQueue).length > 0 && __privateGet(this, _videoSampleQueue)[0].decodeTimestamp <= audioSample.decodeTimestamp) {
          let videoSample = __privateGet(this, _videoSampleQueue).shift();
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
        }
        if (audioSample.decodeTimestamp <= __privateGet(this, _videoTrack).lastDecodeTimestamp) {
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
        } else {
          __privateGet(this, _audioSampleQueue).push(audioSample);
        }
      } else {
        __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
      }
    }
    /** Finalizes the file, making it ready for use. Must be called after all video and audio chunks have been added. */
    finalize() {
      if (__privateGet(this, _finalized)) {
        throw new Error("Cannot finalize a muxer more than once.");
      }
      if (__privateGet(this, _options).fastStart === "fragmented") {
        for (let videoSample of __privateGet(this, _videoSampleQueue))
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
        for (let audioSample of __privateGet(this, _audioSampleQueue))
          __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
        __privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this, false);
      } else {
        if (__privateGet(this, _videoTrack))
          __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _videoTrack));
        if (__privateGet(this, _audioTrack))
          __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _audioTrack));
      }
      let tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter(Boolean);
      if (__privateGet(this, _options).fastStart === "in-memory") {
        let mdatSize;
        for (let i = 0; i < 2; i++) {
          let movieBox2 = moov(tracks, __privateGet(this, _creationTime));
          let movieBoxSize = __privateGet(this, _writer).measureBox(movieBox2);
          mdatSize = __privateGet(this, _writer).measureBox(__privateGet(this, _mdat));
          let currentChunkPos = __privateGet(this, _writer).pos + movieBoxSize + mdatSize;
          for (let chunk of __privateGet(this, _finalizedChunks)) {
            chunk.offset = currentChunkPos;
            for (let { data } of chunk.samples) {
              currentChunkPos += data.byteLength;
              mdatSize += data.byteLength;
            }
          }
          if (currentChunkPos < 2 ** 32)
            break;
          if (mdatSize >= 2 ** 32)
            __privateGet(this, _mdat).largeSize = true;
        }
        let movieBox = moov(tracks, __privateGet(this, _creationTime));
        __privateGet(this, _writer).writeBox(movieBox);
        __privateGet(this, _mdat).size = mdatSize;
        __privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
        for (let chunk of __privateGet(this, _finalizedChunks)) {
          for (let sample of chunk.samples) {
            __privateGet(this, _writer).write(sample.data);
            sample.data = null;
          }
        }
      } else if (__privateGet(this, _options).fastStart === "fragmented") {
        let startPos = __privateGet(this, _writer).pos;
        let mfraBox = mfra(tracks);
        __privateGet(this, _writer).writeBox(mfraBox);
        let mfraBoxSize = __privateGet(this, _writer).pos - startPos;
        __privateGet(this, _writer).seek(__privateGet(this, _writer).pos - 4);
        __privateGet(this, _writer).writeU32(mfraBoxSize);
      } else {
        let mdatPos = __privateGet(this, _writer).offsets.get(__privateGet(this, _mdat));
        let mdatSize = __privateGet(this, _writer).pos - mdatPos;
        __privateGet(this, _mdat).size = mdatSize;
        __privateGet(this, _mdat).largeSize = mdatSize >= 2 ** 32;
        __privateGet(this, _writer).patchBox(__privateGet(this, _mdat));
        let movieBox = moov(tracks, __privateGet(this, _creationTime));
        if (typeof __privateGet(this, _options).fastStart === "object") {
          __privateGet(this, _writer).seek(__privateGet(this, _ftypSize));
          __privateGet(this, _writer).writeBox(movieBox);
          let remainingBytes = mdatPos - __privateGet(this, _writer).pos;
          __privateGet(this, _writer).writeBox(free(remainingBytes));
        } else {
          __privateGet(this, _writer).writeBox(movieBox);
        }
      }
      __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
      __privateGet(this, _writer).finalize();
      __privateSet(this, _finalized, true);
    }
  };
  _options = new WeakMap();
  _writer = new WeakMap();
  _ftypSize = new WeakMap();
  _mdat = new WeakMap();
  _videoTrack = new WeakMap();
  _audioTrack = new WeakMap();
  _creationTime = new WeakMap();
  _finalizedChunks = new WeakMap();
  _nextFragmentNumber = new WeakMap();
  _videoSampleQueue = new WeakMap();
  _audioSampleQueue = new WeakMap();
  _finalized = new WeakMap();
  _validateOptions = new WeakSet();
  validateOptions_fn = function(options) {
    if (typeof options !== "object") {
      throw new TypeError("The muxer requires an options object to be passed to its constructor.");
    }
    if (!(options.target instanceof Target)) {
      throw new TypeError("The target must be provided and an instance of Target.");
    }
    if (options.video) {
      if (!SUPPORTED_VIDEO_CODECS.includes(options.video.codec)) {
        throw new TypeError(`Unsupported video codec: ${options.video.codec}`);
      }
      if (!Number.isInteger(options.video.width) || options.video.width <= 0) {
        throw new TypeError(`Invalid video width: ${options.video.width}. Must be a positive integer.`);
      }
      if (!Number.isInteger(options.video.height) || options.video.height <= 0) {
        throw new TypeError(`Invalid video height: ${options.video.height}. Must be a positive integer.`);
      }
      const videoRotation = options.video.rotation;
      if (typeof videoRotation === "number" && ![0, 90, 180, 270].includes(videoRotation)) {
        throw new TypeError(`Invalid video rotation: ${videoRotation}. Has to be 0, 90, 180 or 270.`);
      } else if (Array.isArray(videoRotation) && (videoRotation.length !== 9 || videoRotation.some((value) => typeof value !== "number"))) {
        throw new TypeError(`Invalid video transformation matrix: ${videoRotation.join()}`);
      }
      if (options.video.frameRate !== void 0 && (!Number.isInteger(options.video.frameRate) || options.video.frameRate <= 0)) {
        throw new TypeError(
          `Invalid video frame rate: ${options.video.frameRate}. Must be a positive integer.`
        );
      }
    }
    if (options.audio) {
      if (!SUPPORTED_AUDIO_CODECS.includes(options.audio.codec)) {
        throw new TypeError(`Unsupported audio codec: ${options.audio.codec}`);
      }
      if (!Number.isInteger(options.audio.numberOfChannels) || options.audio.numberOfChannels <= 0) {
        throw new TypeError(
          `Invalid number of audio channels: ${options.audio.numberOfChannels}. Must be a positive integer.`
        );
      }
      if (!Number.isInteger(options.audio.sampleRate) || options.audio.sampleRate <= 0) {
        throw new TypeError(
          `Invalid audio sample rate: ${options.audio.sampleRate}. Must be a positive integer.`
        );
      }
    }
    if (options.firstTimestampBehavior && !FIRST_TIMESTAMP_BEHAVIORS.includes(options.firstTimestampBehavior)) {
      throw new TypeError(`Invalid first timestamp behavior: ${options.firstTimestampBehavior}`);
    }
    if (typeof options.fastStart === "object") {
      if (options.video) {
        if (options.fastStart.expectedVideoChunks === void 0) {
          throw new TypeError(`'fastStart' is an object but is missing property 'expectedVideoChunks'.`);
        } else if (!Number.isInteger(options.fastStart.expectedVideoChunks) || options.fastStart.expectedVideoChunks < 0) {
          throw new TypeError(`'expectedVideoChunks' must be a non-negative integer.`);
        }
      }
      if (options.audio) {
        if (options.fastStart.expectedAudioChunks === void 0) {
          throw new TypeError(`'fastStart' is an object but is missing property 'expectedAudioChunks'.`);
        } else if (!Number.isInteger(options.fastStart.expectedAudioChunks) || options.fastStart.expectedAudioChunks < 0) {
          throw new TypeError(`'expectedAudioChunks' must be a non-negative integer.`);
        }
      }
    } else if (![false, "in-memory", "fragmented"].includes(options.fastStart)) {
      throw new TypeError(`'fastStart' option must be false, 'in-memory', 'fragmented' or an object.`);
    }
    if (options.minFragmentDuration !== void 0 && (!Number.isFinite(options.minFragmentDuration) || options.minFragmentDuration < 0)) {
      throw new TypeError(`'minFragmentDuration' must be a non-negative number.`);
    }
  };
  _writeHeader = new WeakSet();
  writeHeader_fn = function() {
    __privateGet(this, _writer).writeBox(ftyp({
      holdsAvc: __privateGet(this, _options).video?.codec === "avc",
      fragmented: __privateGet(this, _options).fastStart === "fragmented"
    }));
    __privateSet(this, _ftypSize, __privateGet(this, _writer).pos);
    if (__privateGet(this, _options).fastStart === "in-memory") {
      __privateSet(this, _mdat, mdat(false));
    } else if (__privateGet(this, _options).fastStart === "fragmented") {
    } else {
      if (typeof __privateGet(this, _options).fastStart === "object") {
        let moovSizeUpperBound = __privateMethod(this, _computeMoovSizeUpperBound, computeMoovSizeUpperBound_fn).call(this);
        __privateGet(this, _writer).seek(__privateGet(this, _writer).pos + moovSizeUpperBound);
      }
      __privateSet(this, _mdat, mdat(true));
      __privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
    }
    __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
  };
  _computeMoovSizeUpperBound = new WeakSet();
  computeMoovSizeUpperBound_fn = function() {
    if (typeof __privateGet(this, _options).fastStart !== "object")
      return;
    let upperBound = 0;
    let sampleCounts = [
      __privateGet(this, _options).fastStart.expectedVideoChunks,
      __privateGet(this, _options).fastStart.expectedAudioChunks
    ];
    for (let n of sampleCounts) {
      if (!n)
        continue;
      upperBound += (4 + 4) * Math.ceil(2 / 3 * n);
      upperBound += 4 * n;
      upperBound += (4 + 4 + 4) * Math.ceil(2 / 3 * n);
      upperBound += 4 * n;
      upperBound += 8 * n;
    }
    upperBound += 4096;
    return upperBound;
  };
  _prepareTracks = new WeakSet();
  prepareTracks_fn = function() {
    if (__privateGet(this, _options).video) {
      __privateSet(this, _videoTrack, {
        id: 1,
        info: {
          type: "video",
          codec: __privateGet(this, _options).video.codec,
          width: __privateGet(this, _options).video.width,
          height: __privateGet(this, _options).video.height,
          rotation: __privateGet(this, _options).video.rotation ?? 0,
          decoderConfig: null
        },
        // The fallback contains many common frame rates as factors
        timescale: __privateGet(this, _options).video.frameRate ?? 57600,
        samples: [],
        finalizedChunks: [],
        currentChunk: null,
        firstDecodeTimestamp: void 0,
        lastDecodeTimestamp: -1,
        timeToSampleTable: [],
        compositionTimeOffsetTable: [],
        lastTimescaleUnits: null,
        lastSample: null,
        compactlyCodedChunkTable: []
      });
    }
    if (__privateGet(this, _options).audio) {
      __privateSet(this, _audioTrack, {
        id: __privateGet(this, _options).video ? 2 : 1,
        info: {
          type: "audio",
          codec: __privateGet(this, _options).audio.codec,
          numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
          sampleRate: __privateGet(this, _options).audio.sampleRate,
          decoderConfig: null
        },
        timescale: __privateGet(this, _options).audio.sampleRate,
        samples: [],
        finalizedChunks: [],
        currentChunk: null,
        firstDecodeTimestamp: void 0,
        lastDecodeTimestamp: -1,
        timeToSampleTable: [],
        compositionTimeOffsetTable: [],
        lastTimescaleUnits: null,
        lastSample: null,
        compactlyCodedChunkTable: []
      });
      if (__privateGet(this, _options).audio.codec === "aac") {
        let guessedCodecPrivate = __privateMethod(this, _generateMpeg4AudioSpecificConfig, generateMpeg4AudioSpecificConfig_fn).call(
          this,
          2,
          // Object type for AAC-LC, since it's the most common
          __privateGet(this, _options).audio.sampleRate,
          __privateGet(this, _options).audio.numberOfChannels
        );
        __privateGet(this, _audioTrack).info.decoderConfig = {
          codec: __privateGet(this, _options).audio.codec,
          description: guessedCodecPrivate,
          numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
          sampleRate: __privateGet(this, _options).audio.sampleRate
        };
      }
    }
  };
  _generateMpeg4AudioSpecificConfig = new WeakSet();
  generateMpeg4AudioSpecificConfig_fn = function(objectType, sampleRate, numberOfChannels) {
    let frequencyIndices = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350];
    let frequencyIndex = frequencyIndices.indexOf(sampleRate);
    let channelConfig = numberOfChannels;
    let configBits = "";
    configBits += objectType.toString(2).padStart(5, "0");
    configBits += frequencyIndex.toString(2).padStart(4, "0");
    if (frequencyIndex === 15)
      configBits += sampleRate.toString(2).padStart(24, "0");
    configBits += channelConfig.toString(2).padStart(4, "0");
    let paddingLength = Math.ceil(configBits.length / 8) * 8;
    configBits = configBits.padEnd(paddingLength, "0");
    let configBytes = new Uint8Array(configBits.length / 8);
    for (let i = 0; i < configBits.length; i += 8) {
      configBytes[i / 8] = parseInt(configBits.slice(i, i + 8), 2);
    }
    return configBytes;
  };
  _createSampleForTrack = new WeakSet();
  createSampleForTrack_fn = function(track, data, type, timestamp, duration, meta, compositionTimeOffset) {
    let presentationTimestampInSeconds = timestamp / 1e6;
    let decodeTimestampInSeconds = (timestamp - (compositionTimeOffset ?? 0)) / 1e6;
    let durationInSeconds = duration / 1e6;
    let adjusted = __privateMethod(this, _validateTimestamp, validateTimestamp_fn).call(this, presentationTimestampInSeconds, decodeTimestampInSeconds, track);
    presentationTimestampInSeconds = adjusted.presentationTimestamp;
    decodeTimestampInSeconds = adjusted.decodeTimestamp;
    if (meta?.decoderConfig) {
      if (track.info.decoderConfig === null) {
        track.info.decoderConfig = meta.decoderConfig;
      } else {
        Object.assign(track.info.decoderConfig, meta.decoderConfig);
      }
    }
    let sample = {
      presentationTimestamp: presentationTimestampInSeconds,
      decodeTimestamp: decodeTimestampInSeconds,
      duration: durationInSeconds,
      data,
      size: data.byteLength,
      type,
      // Will be refined once the next sample comes in
      timescaleUnitsToNextSample: intoTimescale(durationInSeconds, track.timescale)
    };
    return sample;
  };
  _addSampleToTrack = new WeakSet();
  addSampleToTrack_fn = function(track, sample) {
    if (__privateGet(this, _options).fastStart !== "fragmented") {
      track.samples.push(sample);
    }
    const sampleCompositionTimeOffset = intoTimescale(sample.presentationTimestamp - sample.decodeTimestamp, track.timescale);
    if (track.lastTimescaleUnits !== null) {
      let timescaleUnits = intoTimescale(sample.decodeTimestamp, track.timescale, false);
      let delta = Math.round(timescaleUnits - track.lastTimescaleUnits);
      track.lastTimescaleUnits += delta;
      track.lastSample.timescaleUnitsToNextSample = delta;
      if (__privateGet(this, _options).fastStart !== "fragmented") {
        let lastTableEntry = last(track.timeToSampleTable);
        if (lastTableEntry.sampleCount === 1) {
          lastTableEntry.sampleDelta = delta;
          lastTableEntry.sampleCount++;
        } else if (lastTableEntry.sampleDelta === delta) {
          lastTableEntry.sampleCount++;
        } else {
          lastTableEntry.sampleCount--;
          track.timeToSampleTable.push({
            sampleCount: 2,
            sampleDelta: delta
          });
        }
        const lastCompositionTimeOffsetTableEntry = last(track.compositionTimeOffsetTable);
        if (lastCompositionTimeOffsetTableEntry.sampleCompositionTimeOffset === sampleCompositionTimeOffset) {
          lastCompositionTimeOffsetTableEntry.sampleCount++;
        } else {
          track.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset
          });
        }
      }
    } else {
      track.lastTimescaleUnits = 0;
      if (__privateGet(this, _options).fastStart !== "fragmented") {
        track.timeToSampleTable.push({
          sampleCount: 1,
          sampleDelta: intoTimescale(sample.duration, track.timescale)
        });
        track.compositionTimeOffsetTable.push({
          sampleCount: 1,
          sampleCompositionTimeOffset
        });
      }
    }
    track.lastSample = sample;
    let beginNewChunk = false;
    if (!track.currentChunk) {
      beginNewChunk = true;
    } else {
      let currentChunkDuration = sample.presentationTimestamp - track.currentChunk.startTimestamp;
      if (__privateGet(this, _options).fastStart === "fragmented") {
        let mostImportantTrack = __privateGet(this, _videoTrack) ?? __privateGet(this, _audioTrack);
        const chunkDuration = __privateGet(this, _options).minFragmentDuration ?? 1;
        if (track === mostImportantTrack && sample.type === "key" && currentChunkDuration >= chunkDuration) {
          beginNewChunk = true;
          __privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this);
        }
      } else {
        beginNewChunk = currentChunkDuration >= 0.5;
      }
    }
    if (beginNewChunk) {
      if (track.currentChunk) {
        __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, track);
      }
      track.currentChunk = {
        startTimestamp: sample.presentationTimestamp,
        samples: []
      };
    }
    track.currentChunk.samples.push(sample);
  };
  _validateTimestamp = new WeakSet();
  validateTimestamp_fn = function(presentationTimestamp, decodeTimestamp, track) {
    const strictTimestampBehavior = __privateGet(this, _options).firstTimestampBehavior === "strict";
    const noLastDecodeTimestamp = track.lastDecodeTimestamp === -1;
    const timestampNonZero = decodeTimestamp !== 0;
    if (strictTimestampBehavior && noLastDecodeTimestamp && timestampNonZero) {
      throw new Error(
        `The first chunk for your media track must have a timestamp of 0 (received DTS=${decodeTimestamp}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`
      );
    } else if (__privateGet(this, _options).firstTimestampBehavior === "offset" || __privateGet(this, _options).firstTimestampBehavior === "cross-track-offset") {
      if (track.firstDecodeTimestamp === void 0) {
        track.firstDecodeTimestamp = decodeTimestamp;
      }
      let baseDecodeTimestamp;
      if (__privateGet(this, _options).firstTimestampBehavior === "offset") {
        baseDecodeTimestamp = track.firstDecodeTimestamp;
      } else {
        baseDecodeTimestamp = Math.min(
          __privateGet(this, _videoTrack)?.firstDecodeTimestamp ?? Infinity,
          __privateGet(this, _audioTrack)?.firstDecodeTimestamp ?? Infinity
        );
      }
      decodeTimestamp -= baseDecodeTimestamp;
      presentationTimestamp -= baseDecodeTimestamp;
    }
    if (decodeTimestamp < track.lastDecodeTimestamp) {
      throw new Error(
        `Timestamps must be monotonically increasing (DTS went from ${track.lastDecodeTimestamp * 1e6} to ${decodeTimestamp * 1e6}).`
      );
    }
    track.lastDecodeTimestamp = decodeTimestamp;
    return { presentationTimestamp, decodeTimestamp };
  };
  _finalizeCurrentChunk = new WeakSet();
  finalizeCurrentChunk_fn = function(track) {
    if (__privateGet(this, _options).fastStart === "fragmented") {
      throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");
    }
    if (!track.currentChunk)
      return;
    track.finalizedChunks.push(track.currentChunk);
    __privateGet(this, _finalizedChunks).push(track.currentChunk);
    if (track.compactlyCodedChunkTable.length === 0 || last(track.compactlyCodedChunkTable).samplesPerChunk !== track.currentChunk.samples.length) {
      track.compactlyCodedChunkTable.push({
        firstChunk: track.finalizedChunks.length,
        // 1-indexed
        samplesPerChunk: track.currentChunk.samples.length
      });
    }
    if (__privateGet(this, _options).fastStart === "in-memory") {
      track.currentChunk.offset = 0;
      return;
    }
    track.currentChunk.offset = __privateGet(this, _writer).pos;
    for (let sample of track.currentChunk.samples) {
      __privateGet(this, _writer).write(sample.data);
      sample.data = null;
    }
    __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
  };
  _finalizeFragment = new WeakSet();
  finalizeFragment_fn = function(flushStreamingWriter = true) {
    if (__privateGet(this, _options).fastStart !== "fragmented") {
      throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");
    }
    let tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter((track) => track && track.currentChunk);
    if (tracks.length === 0)
      return;
    let fragmentNumber = __privateWrapper(this, _nextFragmentNumber)._++;
    if (fragmentNumber === 1) {
      let movieBox = moov(tracks, __privateGet(this, _creationTime), true);
      __privateGet(this, _writer).writeBox(movieBox);
    }
    let moofOffset = __privateGet(this, _writer).pos;
    let moofBox = moof(fragmentNumber, tracks);
    __privateGet(this, _writer).writeBox(moofBox);
    {
      let mdatBox = mdat(false);
      let totalTrackSampleSize = 0;
      for (let track of tracks) {
        for (let sample of track.currentChunk.samples) {
          totalTrackSampleSize += sample.size;
        }
      }
      let mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
      if (mdatSize >= 2 ** 32) {
        mdatBox.largeSize = true;
        mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
      }
      mdatBox.size = mdatSize;
      __privateGet(this, _writer).writeBox(mdatBox);
    }
    for (let track of tracks) {
      track.currentChunk.offset = __privateGet(this, _writer).pos;
      track.currentChunk.moofOffset = moofOffset;
      for (let sample of track.currentChunk.samples) {
        __privateGet(this, _writer).write(sample.data);
        sample.data = null;
      }
    }
    let endPos = __privateGet(this, _writer).pos;
    __privateGet(this, _writer).seek(__privateGet(this, _writer).offsets.get(moofBox));
    let newMoofBox = moof(fragmentNumber, tracks);
    __privateGet(this, _writer).writeBox(newMoofBox);
    __privateGet(this, _writer).seek(endPos);
    for (let track of tracks) {
      track.finalizedChunks.push(track.currentChunk);
      __privateGet(this, _finalizedChunks).push(track.currentChunk);
      track.currentChunk = null;
    }
    if (flushStreamingWriter) {
      __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
    }
  };
  _maybeFlushStreamingTargetWriter = new WeakSet();
  maybeFlushStreamingTargetWriter_fn = function() {
    if (__privateGet(this, _writer) instanceof StreamTargetWriter) {
      __privateGet(this, _writer).flush();
    }
  };
  _ensureNotFinalized = new WeakSet();
  ensureNotFinalized_fn = function() {
    if (__privateGet(this, _finalized)) {
      throw new Error("Cannot add new video or audio chunks after the file has been finalized.");
    }
  };
  return __toCommonJS(src_exports);
})();
if (typeof module === "object" && typeof module.exports === "object") Object.assign(module.exports, Mp4Muxer)

;
/* Portable timeline shared by the authoring page, tests and the preset builder.
   Distances are in composition pixels. A key contains ALL actor tracks,
   background, overlay captions and the camera. Each actor has a stable id. */
(function(root){
 'use strict';
 const P=root.Pose||(typeof require==='function'&&require('./pose.js'));
 const {min,max,round,floor,sin,cos,atan2,hypot,abs,PI}=Math;
 const clone=o=>structuredClone(o),clamp=(x,l,h)=>max(l,min(h,x)),pair=(a,i)=>a.slice(i*2,i*2+2);
 const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const zero=spec=>({x:0,y:0,angles:Object.fromEntries(spec.parts.map(p=>[p.name,0])),pins:[]});
 function rigOf(track){
   const [axis,left,right,legL,legR]=track.bones;
   const points={head:pair(axis,0),neck:pair(axis,1),pelvis:pair(axis,2)};
   for(const [k,s] of ['L','R'].entries()){
     const arm=k?right:left,leg=k?legR:legL;
     if(arm?.length)for(const [j,v]of ['shoulder','elbow','wrist','hand'].entries())points[v+'_'+s]=pair(arm,j);
     if(leg?.length)for(const [j,v]of ['hip','knee','ankle','toe'].entries())points[v+'_'+s]=pair(leg,j);
   }
   const parts=[],[x,y]=points.pelvis,span=hypot(x-points.neck[0],y-points.neck[1]),e=max(44,span*3.8);
   function part(name,parent,start,end,width){
    const a=points[start],b=points[end];if(!a||!b)return;
    const vector=[b[0]-a[0],b[1]-a[1]];
    if(hypot(...vector)<1)vector[1]=1;
    const length=hypot(...vector);
    const it={name,parent,start,end,pivot:a,vector,length,width:width*e,limit_degrees:parent?[-53,53]:null};
    if(name==='head'){it.radius=max(length*1.07,span*.67);it.shape='circle';it.limit_degrees=[-46,46]}
    if(name==='pelvis'){it.shape='hips';it.limit_degrees=[-39,39]}
    parts.push(it);
   }
   part('trunk',null,'neck','pelvis',.15);part('head','trunk','neck','head',.37);
   part('pelvis','trunk','pelvis','hip_R',.088);
   for(const s of ['L','R']){
    const k=id=>id+'_'+s;
    for(const [j,p,start,end,w]of [['upper_arm','trunk','shoulder','elbow',.064],['forearm',k('upper_arm'),'elbow','wrist',.058],['hand',k('forearm'),'wrist','hand',.054],['thigh','pelvis','hip','knee',.089],['shin',k('thigh'),'knee','ankle',.08],['foot',k('shin'),'ankle','toe',.07]])part(k(j),p,k(start),k(end),w);
   }
   return P.calibrate({id:track.model,points,parts,extent:e,visual:{flex:[],sourceBounds:track.bounds},cel:true});
 }
 function skeleton(spec){
   let coords=null;
   const rig={spec,scale:1,bodies:Object.fromEntries(spec.parts.map(p=>[p.name,{}])),held:true,point:k=>coords[k],pose:t=>{coords=t}};
   P.apply(rig,zero(spec));return rig;
 }
 let uid=0;
 function id(){return 't'+Date.now().toString(36)+'-'+(++uid).toString(36)}
 function layer(type,title,x,y,extra={}){
    return {id:id(),type,title,x,y,scale:1,angle:0,flip:false,opacity:1,visible:true,locked:false,...extra};
 }
 function actor(spec,x,y,scale=1,opts={}){
   return layer('actor',spec.title||spec.id,x,y,{model:spec.id,scale,pose:zero(spec),...opts});
 }
 function blank(w=1280,h=720,title='Новая сцена'){
  return {format:'cova-scene-v1',name:title,width:w,height:h,fps:24,loop:false,assets:{},audio:null,keys:[]};
 }
 // Interior of the five backgrounds. Only this optional library view
 // removes black bars and the recording overlay. Film presets keep both.
 const backdrops=[
   {ref:'099@0',title:'Скамейка',box:[80,425,635,454,.72]},
   {ref:'087@0',title:'Лужайка',box:[2,127,716,1149,.94]},
   {ref:'079@26',title:'Кухня',box:[3,195,714,891,.90]},
   {ref:'104@66',title:'Трава',box:[5,456,695,426,.65]},
   {ref:'109@43',title:'Цветник',box:[49,392,669,432,.78]}
 ];
 function crop(site,W,H){
   const [x,y,w,h,bias]=site.box,r=max(W/w,H/h),u=W/r,v=H/r;
   return [x+(w-u)*.5,y+(h-v)*bias,u,v];
 }
 function stage(){return {bg:{kind:'color',color:'#edf0ff'},camera:{x:0,y:0,z:1},layers:[]}}
 function snapshot(content,dt=.5,ease='smooth',label=''){
   return {dt,ease,label,content:clone(content)};
 }
 function insert(film,after,content,dt=.5,ease='smooth',label=''){
  const index=clamp(after+1,0,film.keys.length);
  film.keys.splice(index,0,snapshot(content,dt,ease,label));
  return index;
 }
 const duration=f=>f.keys.reduce((n,k)=>n+k.dt,0);
 // Some source recordings finish with up to four AAC packets after
 // the last image. Preserve them when the original timing is intact.
 function nativeSoundEnd(f,pack,total=duration(f)){
   const a=f.audio;
   if(!a?.source||a.source!==pack?.id||a.offset!==0||a.volume!==1||a.muted||Math.abs(total-pack.total/pack.fps)>.00001)return 0;
   const sample=pack.sound?.samples.at(-1);
   return sample?(sample[2]+sample[3])/pack.sound.rate:0;
 }
 const start=(f,i)=>f.keys.slice(0,max(0,i)).reduce((n,k)=>n+k.dt,0);
 const lerp=(a,b,t)=>a+t*(b-a);
 const nframes=(f,fps=f.fps)=>max(1,round(duration(f)*fps));
 const world=(a,x,y)=>{
   const q=a.angle,b=a.flip?-x:x;
   return [a.x+(b*cos(q)-y*sin(q))*a.scale,a.y+(b*sin(q)+y*cos(q))*a.scale];
 };
 const local=(a,x,y)=>{
   const dx=(x-a.x)/a.scale,dy=(y-a.y)/a.scale,q=a.angle;
   return [(dx*cos(q)+dy*sin(q))*(a.flip?-1:1),-dx*sin(q)+dy*cos(q)];
 };
 function mix(a,b,u){
  if(!b||!u||a===b)return a;
  const layers=a.layers.map(layer=>{
   const next=b.layers.find(t=>t.id===layer.id);
   if(!next||!next.visible||!layer.visible||layer.type!==next.type)return layer;
   const q={...layer};
   for(const k of ['x','y','scale','opacity'])q[k]=lerp(layer[k],next[k],u);
   q.angle=layer.angle+P.wrap(next.angle-layer.angle)*u;
   if(layer.type==='actor'&&layer.model===next.model&&layer.cel===next.cel)q.pose=P.interpolate(layer.pose,next.pose,u);
   return q
  });
  const camera={};for(const k of ['x','y','z'])camera[k]=lerp(a.camera[k],b.camera[k],u);
  return {...a,layers,camera};
 }
 const curve=t=>t*t*(3-2*t);
 // A smooth key may be a trimmed interval of a longer transition.
 // Normalize the easing only inside that interval, so splitting twice
 // does not add deceleration or pauses at the new cuts.
 function progress(k,t){
   if(k.ease==='hold')return 0;
   if(k.ease!=='smooth')return t;
   if(!k.span)return curve(t);
   const [a,b]=k.span,lo=curve(a),length=curve(b)-lo;
   return length<1e-13?t:clamp((curve(lerp(a,b,t))-lo)/length,0,1);
 }
 function at(f,t){
  const keys=f.keys,total=duration(f);if(!keys.length)return null;
  const play=f.loop&&t>=total?t%total:t;
  let x=clamp(play,0,total);
  for(const [i,k]of keys.entries()){
   if(x<k.dt-1e-7||i===keys.length-1){
    const frac=clamp(x/k.dt,0,1),u=progress(k,frac);
    const next=keys[i+1]||(f.loop?keys[0]:null);
    const content=mix(k.content,next?.content,u);
    return {index:i,seconds:min(x,max(0,k.dt-1e-7)),fraction:frac,content};
   }
   x-=k.dt;
  }
 }
 // Cut at an exact output frame. Carry the source exposure time forward
 // for both the characters and the plate instead of restarting the movie.
 function split(f,t,edit=null,precise=false){
   const shortest=precise?1e-7:.01;
   const v=at(f,t),k=f.keys[v?.index],sec=v?.seconds;
   if(!k||f.keys.length>=4096||sec<shortest-1e-10||k.dt-sec<shortest-1e-10)return -1;
   const q=snapshot(edit??v.content,max(shortest,k.dt-sec),k.ease,k.label);
   if(q.content.bg.kind==='set'||q.content.layers.some(a=>a.cel))q.content.offset=(q.content.offset||0)+sec;
   if(k.ease==='smooth'){
     const [a,b]=k.span||[0,1],m=lerp(a,b,v.fraction);
     k.span=[a,m];q.span=[m,b];
   }
   k.dt=max(shortest,sec);f.keys.splice(v.index+1,0,q);return v.index+1;
 }
 // Compose a take against a read-only time sample. The source drawing's
 // clock must keep advancing even if one hold becomes many short keys.
 function composite(c,layer){
   let found=false;
   const layers=c.layers.map(a=>{if(a.id!==layer.id)return a;found=true;return layer});
   if(!found)layers.push(layer);
   return {...c,layers};
 }
 // Keep the movement of the other joints on the selected layer as well.
 // A pass that only moves a person may cross cuts and costume changes.
 function layerPass(original,sample){
   if(!sample.live)return sample;
   const {live,fields,joints}=sample;
   const src=original.layers.find(l=>l.id===live.id);
   if(!src||src.type!==live.type||!src.visible)return live;
   const q={...src};
   for(const k of fields)q[k]=live[k];
   if(q.type==='actor'&&joints.length){
     if(joints.length===1&&joints[0]==='face'){
       q.pose=clone(src.pose);if(live.pose.face)q.pose.face=clone(live.pose.face);else delete q.pose.face;
     }else if(q.model!==live.model||q.cel!==live.cel){
       q.pose=live.pose;q.model=live.model;q.title=live.title;
       if(live.cel){q.cel=live.cel;q.tags=live.tags}
       else{delete q.cel;delete q.tags}
     }else{
       q.pose=clone(src.pose);
       for(const k of joints){
         if(k==='pins'){q.pose.pins=live.pose.pins;continue}
         if(k==='face'){if(live.pose.face)q.pose.face=clone(live.pose.face);else delete q.pose.face;continue}
         q.pose.angles[k]=live.pose.angles[k];
         if(live.pose.bends?.[k])(q.pose.bends??={})[k]=live.pose.bends[k];
         else if(q.pose.bends)delete q.pose.bends[k];
       }
     }
   }
   return q;
 }
 function layerSample(live,prev,previous){
   const fields=new Set(previous?.fields),joints=new Set(previous?.joints);
   for(const k of ['x','y','flip','angle','scale','opacity','tags','text','color','stroke']){
      if(k in live&&prev[k]!==live[k])fields.add(k);
   }
   if(live.pose){
     for(const k in live.pose.angles){
       if(live.pose.angles[k]!==prev.pose?.angles[k]||live.pose.bends?.[k]!==prev.pose?.bends?.[k])joints.add(k);
     }
     if(JSON.stringify(live.pose.face)!==JSON.stringify(prev.pose?.face))joints.add('face');
     if(JSON.stringify(live.pose.pins)!==JSON.stringify(prev.pose?.pins))joints.add('pins');
   }
   return {live:clone(live),fields:[...fields],joints:[...joints]};
 }
 function overdub(f,take){
   if(!take.length||!f.keys.length)return null;
   const frames=nframes(f),fps=f.fps,total=duration(f),keys=[];
   if(frames>4096)throw Error('Для дубля выберите сцену до 4096 кадров');
   let prev='',prior=-1;
   for(let i=0;i<frames;i++){
     const t=i/fps,v=at(f,t),k=f.keys[v.index],a=take[min(i,take.length-1)];
     const content=composite(v.content,layerPass(v.content,a));
     // Hold identical neighbours within one exposure. A cut between two
     // similar pictures remains a distinct, editable key.
     const dt=i===frames-1?total-t:1/fps;
     const signature=JSON.stringify(content);
     if(v.index===prior&&signature===prev)keys.at(-1).dt+=dt;
     else{
       const q=snapshot(content,dt,'hold',k.label);
       if(q.content.bg.kind==='set'||q.content.layers.some(l=>l.cel)){
         const offset=(v.content.offset||0)+v.seconds;
         if(offset>1e-8)q.content.offset=offset;
       }
       keys.push(q);
     }
     prev=signature;prior=v.index;
   }
   return keys;
 }
 function source(pack){
  const f=blank(pack.w,pack.h,pack.title);
  f.fps=pack.fps;f.source=pack.id;f.audio=pack.sound?{source:pack.id,volume:1,offset:0,muted:false}:null;
  let active=[];
  for(const t of pack.list){
   const c=stage(),ref=pack.id+'@'+t.start;
   c.bg={kind:'set',ref};
   c.layers=t.cast.map(data=>{
    const spec=rigOf(data),[u,v]=spec.points.pelvis;
    return actor(spec,u,v,1,{id:data.id,title:data.title,cel:ref+'/'+data.id,tags:true});
   });
   active=Array.from(new Set([...active,...c.layers.map(a=>a.id)]));
   insert(f,f.keys.length-1,c,t.count/f.fps,'hold',t.title);
  }
  return f;
 }
 function reframe(f,rect){
  const [x,y,w,h]=rect;
  f.width=w;f.height=h;
  for(let k of f.keys){const c=k.content.camera;c.x-=x;c.y-=y}
 }
 function frameTime(f,s){return max(0,min(nframes(f)-1,floor(s*f.fps+1e-6)))}
 function read(o,api){
   const err=x=>{throw Error(x||'Некорректный файл сцены')};
   const num=(a,l=-1e5,h=1e5)=>{if(!Number.isFinite(a)||a<l||a>h)err('Проверьте числа в сцене');return a};
   const str=(s,len=100)=>{if(typeof s!=='string'||s.length>len)err('Проверьте подписи в сцене');return s};
   const token=x=>{if(!/^[a-zA-Z0-9_-]{1,80}$/.test(str(x))||x in Object.prototype)err('Недопустимое имя слоя');return x};
   const one=(a,list)=>{if(!list.includes(a))err('Неизвестный тип слоя или перехода');return a};
   const color=c=>{if(!/^#[a-f\d]{6}$/i.test(str(c)))err('Нужен цвет RGB');return c};
   if(o?.format!=='cova-scene-v1'||!Array.isArray(o.keys)||o.keys.length>4096)err('Выберите проект .scene.json');
   const f=blank(round(num(o.width,48,4096)),round(num(o.height,48,4096)),str(o.name,128));
   f.fps=num(o.fps,1,60);f.loop=!!o.loop;
   if(f.width*f.height>9e6)err('Кадр больше 9 мегапикселей');
   if(o.source){if(!api.pack(o.source))err('Не найдено видео сцены');f.source=o.source}
   for(let k in o.assets){
    const a=o.assets[k];token(k);
    if(!a||typeof a!=='string'||!/^data:(image\/(png|jpeg|webp)|audio\/(x-m4a|wav|mpeg|mp4|aac|ogg|webm|x-wav));base64,[A-Za-z0-9+/]+=*$/.test(a))err('Можно добавлять только локальные изображения и звук');
    f.assets[k]=a;
   }
   if(o.audio){
    const a=o.audio;
    if(a.asset&&!f.assets[token(a.asset)]?.startsWith("data:audio/")||!a.asset&&!api.pack(a.source)?.sound)err('Не найдена дорожка');
    f.audio={...(a.asset?{asset:a.asset}:{source:a.source}),muted:!!a.muted,volume:num(a.volume,0,1),offset:num(a.offset,-7200,7200)};
   }
   function content(c){
    const d=stage(),cam=c.camera,bg=c.bg;
    if(c.offset!=null)d.offset=num(c.offset,0,1e6);
    d.camera={x:num(cam.x),y:num(cam.y),z:num(cam.z,.05,20)};
    const kind=one(bg.kind,['set','color','none','image']);
    d.bg={kind};
    if(kind==='set'){
      if(!api.exposure(bg.ref))err('Не найден фон кадра');d.bg.ref=bg.ref;
      if(bg.fit&&backdrops.some(p=>p.ref===bg.ref))d.bg.fit=true;
    }
    if(kind==='color')d.bg.color=color(bg.color);
    if(kind==='image'){if(!f.assets[token(bg.asset)]?.startsWith('data:image/'))err('Не найден рисунок');d.bg.asset=bg.asset}
    if(!Array.isArray(c.layers)||c.layers.length>100)err('Проверьте число слоёв');
    const seen=new Set();
    for(const l of c.layers){
     const id=token(l.id);if(seen.has(id))err('У слоёв совпадают номера');seen.add(id);
     const a=layer(one(l.type,['actor','image','text']),str(l.title,120),num(l.x),num(l.y),{id,angle:num(l.angle,-200,200),scale:num(l.scale,.003,80),flip:!!l.flip,opacity:num(l.opacity,0,1),locked:!!l.locked,visible:!!l.visible});
     if(l.type==='actor'){
      a.model=token(l.model);if(!api.model(a.model))err('Не найден персонаж');
      if(l.cel){a.cel=str(l.cel);a.tags=l.tags!==false}
      const spec=api.spec(a);
      if(!spec||spec.id!==a.model)err('Нет зарегистрированной фигуры');
      a.pose=P.checked(l.pose,spec);a.pose.x=a.pose.y=0;
     }else if(l.type==='image'){
      a.asset=token(l.asset);if(!f.assets[a.asset]?.startsWith('data:image/'))err('Нет изображения слоя');
     }else{
      a.text=str(l.text,3000);a.color=color(l.color);a.size=num(l.size,5,680);a.stroke=!!l.stroke;
     }
     d.layers.push(a)
    }
    return d;
   }
   for(const k of o.keys){
    f.keys.push({dt:num(k.dt,1e-7,3600),ease:one(k.ease,['hold','linear','smooth']),label:str(k.label||'',128),content:content(k.content)});
    if(k.span!=null&&k.ease==='smooth'){
      if(!Array.isArray(k.span)||k.span.length!==2)err('Проверьте переход между кадрами');
      const [a,b]=k.span.map(t=>num(t,0,1));
      if(a>=b)err('Проверьте границы перехода');
      f.keys.at(-1).span=[a,b];
    }
   }
   if(o.draft)f.draft=content(o.draft);
   if(o.cursor!=null)f.cursor=round(num(o.cursor,-1,max(-1,f.keys.length-1)));
   return f;
 }
 const api={id,clone,zero,rigOf,skeleton,clamp,layer,actor,stage,blank,snapshot,insert,duration,nativeSoundEnd,nframes,start,at,mix,split,frameTime,composite,overdub,layerSample,layerPass,source,backdrops,crop,world,local,reframe,read};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SceneKit=api;
})(globalThis);

;
/* Lossless exposure sheets. Every moving actor has a cropped colour and
   coverage plane. The set has its own filled-in pixels behind the actors.
   There is no video player behind the canvas. Subframe deltas are applied
   to the independent planes, forwards or backwards, while scrubbing. */
(function(root){
 'use strict';
 const K=root.SceneKit||(typeof require==='function'&&require('./scene-core.js'));
 const {min,max,round,floor}=Math;
 const b64=s=>{
  if(typeof Uint8Array.fromBase64==='function')return Uint8Array.fromBase64(s);
  if(typeof Buffer!=='undefined')return Uint8Array.from(Buffer.from(s,'base64'));
  const raw=atob(s),a=new Uint8Array(raw.length);
  for(let i=0;i<a.length;i++)a[i]=raw.charCodeAt(i);
  return a;
 };
 async function expand(bytes){
   if(typeof require==='function'&&typeof document==='undefined')return new Uint8Array(require('node:zlib').inflateSync(bytes));
   if(typeof DecompressionStream!=='function')throw Error('Для открытия рисунков нужен браузер с поддержкой DecompressionStream');
   const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
   return new Uint8Array(await new Response(stream).arrayBuffer());
 }
 function docCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
 function img(src){return new Promise((ok,bad)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>bad(Error('Не удалось прочитать изображение'));i.src=src})}
 const opaque=0xff000000;
 async function decode(exp,w,h,canvas=docCanvas){
  const data=await expand(b64(exp.bytes));
  if(data.length!==exp.size)throw Error('Ошибка пакета рисунков');
  const view=new DataView(data.buffer,data.byteOffset,data.byteLength);
  const stack=[{id:'',box:[0,0,w,h]},...exp.cast],planes=new Map();
  let offset=0,ordinal=0,version=1;
  for(const sheet of stack){
   const [left,top,width,height]=sheet.box,begin=offset;
   for(let y=0;y<height;y++){
     const last=offset+width*4;
     for(let p=offset+4;p<last;p++)data[p]+=data[p-4];
     offset=last;
   }
   const raw=new Uint32Array(data.buffer,data.byteOffset+begin,width*height);
   const c=canvas(width,height),ctx=c.getContext('2d'),im=ctx.createImageData(width,height),px=new Uint32Array(im.data.buffer);
   let stamp=-1,style='';
   // 1 is a painted cel, 2 is the original name label, 3 is the narrow
   // registration matte. Moving the actor exposes the restored plate.
   function bitmap(mode='full'){
    if(stamp!==version||style!==mode){
     if(!sheet.id)px.set(raw);
     else{
      const tag=mode==='labels'||mode==='cut'||mode==='full',art=mode!=='labels',rim=mode==='full';
      for(let i=0;i<raw.length;i++){
        const u=raw[i],m=u>>>24;
        px[i]=m===1&&art||m===2&&tag||m===3&&rim?u|opaque:0;
      }
     }
     ctx.putImageData(im,0,0);stamp=version;style=mode;
    }
    return c;
   }
   const hit=(x,y,tags=true)=>{
     const u=floor(x)-left,v=floor(y)-top;
     if(u<0||v<0||u>=width||v>=height)return false;
     const m=raw[v*width+u]>>>24;
     return m===1||tags&&m===2;
   };
   planes.set(sheet.id,{sheet,left,top,width,height,raw,bitmap,hit,get version(){return version}});
  }
  if(offset!==exp.offsets[0])throw Error('Неверные границы слоёв');
  function change(a,b,sign){
   if(a===b)return;
   version++;
   while(a<b){
     let p=view.getUint32(a,true)*4;
     const n=view.getUint16(a+4,true),end=p+4*n;a+=6;
     for(;p<end;p+=4){
       data[p]+=data[a++]*sign;data[p+1]+=data[a++]*sign;data[p+2]+=data[a++]*sign;
     }
   }
  }
  function seek(frame){
   frame=K.clamp(frame|0,0,exp.count-1);
   while(ordinal<frame){change(exp.offsets[ordinal],exp.offsets[ordinal+1],1);ordinal++}
   while(ordinal>frame){change(exp.offsets[ordinal-1],exp.offsets[ordinal],-1);ordinal--}
  }
  return {planes,seek,get ordinal(){return ordinal}};
 }
 function library(packs,models,options={}){
   const canvas=options.canvas||docCanvas,load=options.load||img;
   const packMap=new Map(packs.map(p=>[p.id,p])),modelMap=new Map(models.map(m=>[m.id,m]));
   const shots=new Map(),slots=new Map(),drawings=new Map(),active=new Map(),pending=new Map(),images=new Map(),skins=new Map(),scapes=new Map();
   for(let p of packs)for(let s of p.list){
     const ref=p.id+'@'+s.start;shots.set(ref,s);
     slots.set(ref,{ref,pack:p,sheet:s,sub:''});
     for(const t of s.cast){
       const id=ref+'/'+t.id;slots.set(id,{ref,pack:p,sheet:s,sub:t.id,data:t});
       const spec=K.rigOf(t);
       if(t.stock)spec.visual.flex=modelMap.get(t.model)?.visual.flex||[];
       drawings.set(id,spec);
     }
   }
   const model=id=>modelMap.get(id);
   const pack=id=>packMap.get(id);
   const exposure=id=>shots.get(id);
   const spec=l=>l.cel?drawings.get(l.cel):model(l.model);
   const slot=id=>slots.get(id);
   async function ensure(id){
     const d=slot(id);if(!d)throw Error('Недоступен рисунок '+id);
     const {ref,pack:p,sheet:s}=d;
     if(active.has(ref))return;
     if(!pending.has(ref)){
       const promise=Promise.resolve(options.exposure?.(p,s)||s).then(data=>decode(data,p.w,p.h,canvas)).then(buf=>{active.set(ref,buf)}).finally(()=>pending.delete(ref));
       pending.set(ref,promise);
     }
     await pending.get(ref);
   }
   function plane(id,sec=0){
     const d=slot(id),image=d&&active.get(d.ref);if(!image)return null;
     image.seek(floor(sec*d.pack.fps+1e-6));
     return image.planes.get(d.sub);
   }
   async function skin(id){
     const m=model(id);if(!m)throw Error('Нет модели '+id);
     if(!skins.has(id)){
      const loading=options.skin(m);
      skins.set(id,loading);
      try{const v=await loading;scapes.set(id,v);return v}catch(e){skins.delete(id);throw e}
     }
     return skins.get(id);
   }
   async function picture(id,assets){
     if(!images.has(id)||images.get(id).url!==assets[id]){
       const im=await load(assets[id]);images.set(id,{url:assets[id],im});
     }
     return images.get(id).im;
   }
   async function prepare(f,extra=null,progress=null,drop=false){
     const sheets=new Set(),people=new Set(),pics=new Set();let hasFace=false;
     for(const c of [...f.keys.map(k=>k.content),f.draft,extra].filter(Boolean)){
       if(c.bg.kind==='set')sheets.add(c.bg.ref);
       if(c.bg.kind==='image')pics.add(c.bg.asset);
       for(const a of c.layers){
        if(a.pose?.face)hasFace=true;
        if(a.cel){sheets.add(slot(a.cel).ref);people.add(a.model)}
        else if(a.type==='actor')people.add(a.model);
        else if(a.type==='image')pics.add(a.asset);
       }
     }
     if(hasFace)await options.face?.();
     if(f.audio?.source)await options.music?.(pack(f.audio.source));
     if(drop){
       for(const k of active.keys())if(!sheets.has(k))active.delete(k);
       for(const k of images.keys())if(!pics.has(k))images.delete(k);
     }
     const list=[...[...sheets].map(k=>()=>ensure(k)),...[...people].map(k=>()=>skin(k)),...[...pics].map(k=>()=>picture(k,f.assets))];
     for(const [i,fn] of list.entries()){await fn();progress?.(i+1,list.length)}
   }
   return {prepare,ensure,skin,picture,canvas,load,model,pack,exposure,spec,slot,plane,packs,models,
    image:k=>images.get(k)?.im,art:id=>scapes.get(id),dispose(){active.clear();scapes.clear();skins.clear();images.clear()}};
 }
 const api={library,b64,decode,expand,img,docCanvas};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SceneMedia=api;
})(globalThis);

;
/* Traced internal boundaries on the actual cutouts, in source pixels.
   The external contour is always supplied by the exposure's alpha plane.
   A few camera moves share a contour through their measured registration. */
(function(root){
 'use strict';
 const data=new Map();
 const points=s=>s.trim().split(/\s+/).map(Number);
 function define(key,regions,o={},copy=[]){
   const poly=regions.map(([k,p])=>[k,points(p)]);
   data.set(key,{...o,poly});
   for(const [id,x,y,s=1]of copy){
     data.set(id,{...o,poly:poly.map(([k,p])=>[k,p.map((n,i)=>n*s+(i%2?y:x))])});
   }
 }
 const h99=['head','220 550 390 550 390 681 330 681 314 677 300 676 289 682 269 690 220 690'];
 define('099@12/mira',[
   ['armR','310 677 316 676 326 679 330 680 339 679 354 682 357 699 339 694 326 688 315 686'],
   h99,
   ['armL','270 689 289 680 291 683 294 684 292 688 286 691 292 697 295 702 302 703 303 707 296 707 295 714 289 714 286 709 273 698'],
   ['legL','253 697 287 710 305 710 304 747 300 774 232 774'],
   ['legR','304 709 336 705 345 777 301 777 303 730']
 ],{front:['armL','armR'],head:[302,644,.69,0]},[['099@24/mira',-1,0]]);
 define('099@36/mira',[
   ['head','223 565 395 565 395 688 330 682 319 674 300 674 290 679 269 688 225 684'],
   ['armL','260 682 293 678 303 676 296 707 293 727 261 725'],
   ['armR','318 678 334 682 350 712 324 721 323 700'],
   ['legL','272 704 311 705 310 763 265 763'],
   ['legR','310 705 344 701 364 764 309 764']
 ]);
 define('099@48/mira',[
   ['head','208 574 375 574 375 688 329 683 320 676 307 674 286 677 273 685 222 678'],
   ['armL','250 686 286 677 297 676 295 686 268 721 243 721'],
   ['armR','312 675 360 685 362 701 330 696 319 692 315 688'],
   ['legR','306 704 322 699 369 727 370 747 338 747 315 727 306 719'],
   ['legL','268 699 298 704 313 702 347 760 343 777 255 778']
 ]);
 define('099@60/mira',[
   ['armL','253 685 295 677 301 678 297 686 252 708'],
   ['head','223 562 396 562 396 693 323 685 310 680 293 680 254 689 210 689'],
   ['armR','315 683 343 701 359 726 337 729 317 704 313 693'],
   ['legL','239 703 290 703 301 708 302 735 291 749 241 745'],
   ['legR','300 707 318 711 338 777 293 777 301 732']
 ],{front:['armL']});
 define('099@72/mira',[
   ['armR','246 668 258 671 281 674 306 674 307 682 300 686 277 683 249 684'],
   ['head','210 569 377 569 379 694 312 685 305 679 289 678 250 697 213 698'],
   ['armL','263 688 286 687 281 701 276 719 254 717'],
   ['legL','272 701 292 702 290 763 260 765'],
   ['legR','292 702 307 701 326 768 289 768']
 ],{front:['armR'],head:[295,640,.67,0]});
 define('099@84/mira',[
   ['armR','263 642 271 635 282 626 293 612 298 607 301 598 306 598 304 607 320 611 318 617 306 615 301 625 283 642 272 648 266 655 261 652'],
   ['armL','211 653 214 647 220 647 221 656 230 658 241 663 243 674 218 672'],
   ['head','164 507 347 507 345 674 287 661 265 645 235 646 196 669 164 671'],
   ['legR','253 685 278 683 310 678 323 698 302 724 271 728 260 711'],
   ['legL','226 686 257 687 286 724 292 770 228 770']
 ],{front:['armL','armR'],head:[240,600,.795,-.095]});
 define('099@84/vika',[
   ['head','305 540 456 540 457 668 397 660 376 658 365 662 352 653 325 650'],
   ['plait','367 657 381 661 368 690 361 704 358 714 346 721 339 718 350 687'],
   ['armL','372 664 383 666 370 698 364 706 354 705 357 695'],
   ['armR','396 662 407 663 437 695 433 712 419 707 396 675'],
   ['legL','337 705 362 707 376 710 387 711 379 761 335 768'],
   ['legR','387 711 407 706 443 765 377 770']
 ]);
 define('087@0/mira',[
   ['armL','335 790 363 786 368 812 359 858 346 910 348 959 322 974 293 978 282 954 306 814'],
   ['head','120 380 620 380 619 873 500 852 430 814 400 783 350 783 295 849 199 875 122 845'],
   ['armR','440 826 459 831 459 914 480 929 483 955 461 966 456 920 455 885 447 852'],
   ['pelvis','327 897 345 906 381 913 413 911 457 897 468 987 419 996 417 1010 320 1010 346 956'],
   ['legL','292 935 407 937 412 1002 409 1036 408 1071 411 1104 418 1129 413 1140 302 1160'],
   ['legR','389 934 497 902 553 1143 395 1145']
 ],{front:['armL'],pants:[316,897,157,118,101,63,110,98],cover:['legR','armR'],substitute:['legR']});
 define('087@9/mira',[
   ['armL','186 696 189 686 193 682 199 678 207 676 214 679 220 686 234 709 261 739 288 767 303 777 317 795 315 823 300 824 284 810 269 797 237 768 207 731 191 723 184 722 183 715 188 707'],
   ['head','85 396 603 397 601 816 430 832 393 843 388 828 358 807 354 795 327 795 304 794 295 840 251 867 176 879 80 817'],
   ['armR','381 859 461 807 501 795 527 866 386 914 381 893'],
   ['pelvis','272 910 306 920 335 926 391 922 400 1005 369 1009 351 1000 316 982 262 968'],
   ['legL','147 939 269 950 322 980 354 1000 360 1031 344 1060 163 1050'],
   ['legR','335 973 400 959 420 1172 280 1170']
 ],{front:['armL'],head:[335,667,1.045,-.048],pants:[257,914,149,102,77,38,72,86],cover:['legR']});
 define('087@43/mira',[
   ['head','118 474 558 480 540 884 419 879 353 826 309 824 260 869 188 891 117 881'],
   ['armL','262 850 286 836 301 858 268 899 303 930 322 953 315 970 290 981 174 905'],
   ['armR','348 849 395 837 445 878 451 943 386 974 369 941 386 899 357 876'],
   ['pelvis','262 942 309 960 344 961 401 950 426 1030 374 1038 348 1031 316 1046 251 1039'],
   ['legL','210 988 328 1018 338 1188 178 1193'],
   ['legR','337 1023 466 978 499 1200 333 1192']
 ],{front:['armL'],pants:[251,944,177,110,95,44,96,91]});
 define('079@0/mira',[
   ['head','48 343 553 342 550 743 424 765 395 761 356 739 315 745 297 768 167 832 69 812'],
   ['armL','284 748 310 747 324 779 297 843 275 898 266 923 218 915 218 858'],
   ['armR','356 754 391 758 407 784 509 756 530 836 376 831 359 788'],
   ['tail','0 828 204 838 265 925 308 949 273 1023 0 1068'],
   ['legL','187 913 297 933 345 936 351 1134 201 1123'],
   ['legR','344 936 401 918 528 1086 351 1120']
 ],{front:['armL','armR']});
 define('079@17/vika',[
   ['cup','485 817 508 796 565 790 580 914 500 915 492 893 480 889 485 884 482 878 491 875 495 863 491 851 485 847 468 850 457 854 461 841 474 838 486 837'],
   ['head','86 452 608 445 579 762 469 816 435 841 425 840 406 820 379 816 351 819 303 795 267 832 153 804'],
   ['armR','358 839 379 820 399 823 408 857 449 850 471 844 490 841 501 865 490 891 469 889 450 885 420 891 397 895 380 875'],
   ['plait','417 797 459 842 492 1018 414 1021 401 945 390 887'],
   ['armL','260 834 307 824 311 857 267 968 243 985 217 970'],
   ['pelvis','259 911 320 933 386 927 397 991 362 986 337 980 315 976 267 978'],
   ['legL','226 932 333 971 335 1140 209 1148'],
   ['legR','332 966 403 950 419 1156 331 1159']
 ],{front:['armL','armR'],pants:[260,906,139,88,74,43,67,79]});
 define('109@0/mira',[
   ['armR','95 571 118 575 154 572 154 583 105 587'],
   ['head','75 430 259 434 237 594 172 588 157 575 140 574 113 586 67 586'],
   ['armL','101 584 136 581 136 588 125 628 98 630'],
   ['tail','161 618 225 593 268 659 169 654'],
   ['legL','95 620 118 618 143 623 146 685 86 689'],
   ['legR','143 622 170 621 171 683 144 678']
 ],{front:['armR'],cover:['armL']},[['109@43/mira',-70,-77,1.218]]);
 define('109@0/boy',[
   ['head','442 421 653 421 653 555 566 548 548 553 529 551 499 567 451 567'],
   ['armL','485 545 536 546 539 564 535 585 485 588'],
   ['armR','557 553 575 554 624 548 627 583 570 581 558 573'],
   ['legL','491 589 530 596 550 597 546 676 482 676'],
   ['legR','550 597 566 596 623 580 630 671 546 678']
 ],{},[['109@43/boy',-69,-90,1.238]]);
 define('109@0/blue',[
   ['head','204 405 355 404 370 508 325 502 313 532 293 542 260 546 238 531 233 512 197 491'],
   ['armL','269 536 280 544 246 581 237 578'],
   ['armR','293 544 298 540 332 580 313 587 294 561'],
   ['wingL','132 472 261 485 274 537 250 568 242 600 202 642 131 611'],
   ['wingR','315 475 393 493 402 611 322 627 295 561 301 533'],
   ['legL','239 602 268 608 282 609 286 680 226 680'],
   ['legR','282 609 307 605 361 670 286 679']
 ],{front:['armL','armR']});
 define('109@43/blue',[
   ['head','215 424 372 421 400 510 350 515 341 543 322 561 294 565 269 563 251 552 244 525 204 506'],
   ['armL','269 563 280 572 221 631 206 617'],
   ['armR','309 566 319 563 334 597 356 595 360 611 319 615'],
   ['wingL','100 478 244 477 279 563 260 614 219 675 153 691 102 619'],
   ['wingR','333 471 448 510 478 690 368 676 314 612 319 548'],
   ['legL','244 643 288 650 308 650 299 740 251 735'],
   ['legR','306 650 338 643 367 713 294 744']
 ],{front:['armL','armR']});
 function code(x,y,p){
   let inside=false;
   for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
     const a=p[i+1],b=p[j+1];
     if((a>y)!==(b>y)&&x<p[i]+(p[j]-p[i])*(y-a)/(b-a))inside=!inside;
   }
   return inside;
 }
 function get(key){
  const zone=data.get(key);if(!zone)return null;
  return {...zone,own(x,y){
   for(const [k,p]of zone.poly)if(code(x,y,p))return k;
   return 'trunk';
  }};
 }
 const api={get};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CelZones=api;
})(globalThis);

;
/* Independent skin for each camera exposure. Registered drawings use
   the full authored garment meshes and UV cutouts. In-between drawings
   keep their own facial expression and body silhouette. */
(function(root){
 'use strict';
 const P=root.Pose||(typeof require==='function'&&require('./pose.js'));
 const B=root.RigSprites||(typeof require==='function'&&require('./bindings.js'));
 const W=root.RigWarp||(typeof require==='function'&&require('./warp.js'));
 const {sin,cos,abs,hypot,min,max,floor,ceil,round,sqrt,atan2}=Math;
 const unit=t=>max(0,min(1,t)),smooth=t=>{t=unit(t);return t*t*(3-2*t)};
 const distance=(x,y,a,b)=>hypot(x-a,y-b);
 function dressed(state,plane,lib){
   if(state.stockSkin)return state.stockSkin;
   const {rig,spec}=state,source=lib.art(spec.id);if(!source)return null;
   const {scale}=rig,src=rig.spec,[x,y]=src.points.pelvis,[X,Y]=spec.points.pelvis;
   const layers={...source.layers};
   // Replace only the visible pixels in face and hair with the expression
   // of this drawing. Hidden joint extensions remain available in the atlas.
   for(const t of src.visual.parts){
     if(!['head','hair','hair_back','brow_L','brow_R'].includes(t.name))continue;
     const original=source.layers[t.name];if(!original)continue;
     const [w,h]=t.rect.slice(2),im=lib.canvas(w,h),g=im.getContext('2d');
     if(original.rect)g.drawImage(original.image,...original.rect,0,0,w,h);else g.drawImage(original.image,0,0);
     const data=g.getImageData(0,0,w,h),pixels=new Uint32Array(data.data.buffer),[ox,oy]=t.origin;
     for(let j=0;j<h;j++)for(let i=0;i<w;i++){
       const p=i+w*j;
       if((pixels[p]>>>24)<170)continue;
       const a=round((i+ox-x)*scale+X-plane.left),b=round((j+oy-y)*scale+Y-plane.top);
       if(a<0||a>=plane.width||b<0||b>=plane.height)continue;
       const color=plane.raw[a+plane.width*b];if((color>>>24)!==1)continue;
       const dx=(i+ox-src.points.head[0])/src.parts[1].radius,dy=(j+oy-src.points.head[1])/src.parts[1].radius;
       const face=dy>-.13&&dy<.71&&dx*dx+dy*dy<.65;
       const diff=abs((color&255)-(pixels[p]&255))+abs((color>>8&255)-(pixels[p]>>8&255))+abs((color>>16&255)-(pixels[p]>>16&255));
       if(t.name==='head'&&face||diff<80)pixels[p]=color|0xff000000;
     }
     g.putImageData(data,0,0);layers[t.name]={...original,image:im,rect:null};
   }
   state.stockSkin={layers,order:source.order};return state.stockSkin;
 }
 const project=(x,y,b)=>{
    const u=x-b.pivot[0],v=y-b.pivot[1];
    return (u*b.vector[0]+v*b.vector[1])/b.length;
 };
 const dist=(x,y,b)=>{
    const u=unit(project(x,y,b)/b.length);
    return distance(x,y,b.pivot[0]+u*b.vector[0],b.pivot[1]+u*b.vector[1]);
 };
 const K=root.SceneKit||(typeof require==='function'&&require('./scene-core.js'));
 const Z=root.CelZones||(typeof require==='function'&&require('./cel-zones.js'));
 const Wardrobe=root.Wardrobe||(typeof require==='function'&&require('./wardrobe.js'));
 // Keep the actual ground shadow on a separate, unbent plane. Reuse
 // horizontal samples from the same scanline behind the two hidden soles.
 function shadowLayer(plane,spec,lib){
   const box=plane.sheet.shadow;
   if(!box)return null;
   const [cx,cy,rx,ry]=box;
   const x=floor(cx-rx),y=floor(cy-ry),w=ceil(cx+rx)-x,h=ceil(cy+ry)-y;
   const c=lib.canvas(w,h),g=c.getContext('2d'),data=g.createImageData(w,h);
   const rgba=new Uint32Array(data.data.buffer);
   const feet=spec.parts.filter(p=>p.name.startsWith('foot'));
   const near=(x,y)=>feet.some(p=>dist(x,y,p)<max(p.length*.92,spec.parts[0].length*.21));
   let last=0;
   for(let j=0;j<h;j++){
    const row=[];
    for(let i=0;i<w;i++){
     const u=x+i-plane.left,v=y+j-plane.top;
     if(u<0||u>=plane.width||v<0||v>=plane.height||near(i+x+.5,j+y+.5))continue;
     const color=plane.raw[u+v*plane.width];
     if((color>>>24)!==1)continue;
     const r=color&255,b=color>>8&255,f=color>>16&255;
     if(f>164&&b>173&&r>172)continue;
     row.push(color);
    }
    if(row.length)last=row.sort((a,b)=>(a&255)-(b&255))[row.length>>1];
    if(!last)continue;
    for(let i=0;i<w;i++){
     const factor=unit((1-hypot((i+x+.5-cx)/rx,(j+y+.5-cy)/ry))*ry+.59);
     rgba[i+j*w]=(last&0xffffff)|round(factor*255)<<24;
    }
   }
   g.putImageData(data,0,0);
   return {c,x:x-spec.points.pelvis[0],y:y-spec.points.pelvis[1]};
 }
 function coverLimb(g,state,lib,chain){
  // Show only the back of a limb which was occluded in the source drawing.
  // The visible source patch is rendered on top of this support.
  const spec=state.spec,base=lib.model(spec.id),skin=lib.art(spec.id);
  const side=chain.slice(-1),arm=chain.startsWith('arm');
  const ids=(arm?['upper_arm','forearm','hand']:['thigh','shin','foot']).map(n=>n+'_'+side);
  const stock=state.coverRig??=K.skeleton(base),work=state.rig;
  const angle=b=>atan2(b.vector[1],b.vector[0]);
  const scale=spec.parts[0].length/base.parts[0].length;
  for(const name of ids){
   const native=base.parts.find(p=>p.name===name),bone=spec.parts.find(p=>p.name===name);
   if(!native||!bone)continue;
   const [x,y,theta]=work.point(name),[u,v]=stock.point(name);
   const along=min(1.3*scale,max(.76*scale,bone.length/native.length));
   g.save();g.translate(x,y);g.rotate(theta+angle(bone));g.scale(along,scale*.98);
   g.rotate(-angle(native));g.translate(-u,-v);
   B.draw(g,stock,skin.layers,[name],{warp:W});g.restore();
  }
 }
 // A hidden layer is sampled only at a known crossing. The donor is the
 // atlas of that exact costume and is aligned in this exposure's coordinates.
 function underlay(plane,spec,lib,zone,id){
   const isHead=id==='head',base=lib.model(spec.id),skin=lib.art(spec.id);
   if(!skin||isHead&&!zone.head)return;
   const r=K.skeleton(base),c=lib.canvas(plane.width,plane.height),g=c.getContext('2d');
   const [x,y]=spec.points.pelvis;
   const t=spec.parts[0],b=base.parts[0];
   const dirs=p=>atan2(p.vector[1],p.vector[0]);
   const [u,v,scale,angle]=isHead?zone.head:[x,y,t.length/b.length,P.wrap(dirs(t)-dirs(b))];
   g.translate(u-plane.left,v-plane.top);g.rotate(angle);g.scale(scale,scale);
   if(isHead){
     const [a,d]=base.points.head,[p,q]=base.points.pelvis;g.translate(p-a,q-d);
   }
   const layers=skin.order.filter(k=>isHead?/^(hair|hair_back|head|brow_[LR])$/.test(k):k==='trunk');
   B.draw(g,r,skin.layers,layers,{warp:W});
   return new Uint32Array(g.getImageData(0,0,c.width,c.height).data.buffer);
 }
 function build(state,plane,lib,key=state.cel){
   const zone=Z.get(key);
   if(!zone)throw Error('Нет разметки рисунка '+key);
   const spec=state.spec,sheet=plane.sheet,by=Object.fromEntries(spec.parts.map(t=>[t.name,t]));
   const [px,py]=spec.points.pelvis,[hx,hy]=spec.points.head,[nx,ny]=spec.points.neck;
   const d=by.trunk.length,fac=zone.front||sheet.front||[],groups=new Map();
   const {raw,width,height,left,top}=plane;
   const arms=zone.cover||[];
   const shadow=sheet.shadow;
   const codes=new Array(raw.length);
   function add(id,i,pixel){
     let q=groups.get(id);
     if(!q){
      const arm=id.startsWith('arm'),s=id.slice(-1);
      const [a,b,c]=(arm?['upper_arm','forearm','hand']:['thigh','shin','foot']).map(k=>by[k+'_'+s]);
      const link=/^(arm|leg)[LR]$/.test(id)&&a?{a,b,c,arm,s,front:fac.includes(id)}:null;
      q={id,link,indices:[],patch:new Map(),l:1e6,t:1e6,r:-1,b:-1};groups.set(id,q);
     }
     const x=left+i%width,y=top+floor(i/width);
     q.l=min(q.l,x);q.t=min(q.t,y);q.r=max(q.r,x+1);q.b=max(q.b,y+1);
     if(pixel!=null)q.patch.set(i,pixel);else q.indices.push(i);
   }
   for(let i=0;i<raw.length;i++){
     if(raw[i]>>>24!==1)continue;
     const x=left+i%width+.5,y=top+floor(i/width)+.5;
     let id=zone.own(x,y);
     if(shadow&&abs(y-shadow[1])<=shadow[3]+1&&abs(x-shadow[0])<=shadow[2]+2){
       const c=raw[i],r=c&255,g=c>>8&255,b=c>>16&255;
       const white=b>125&&r>158&&g>142;
       const near=['foot_L','foot_R'].some(k=>by[k]&&dist(x,y,by[k])<d*.158);
       if(!near||!white&&r>105&&r-b>52&&g>45)continue;
     }
     if(id==='trunk'&&y>py+d*.29){
       const l=by.thigh_L?min(dist(x,y,by.thigh_L),dist(x,y,by.shin_L)):1e3;
       const r=by.thigh_R?min(dist(x,y,by.thigh_R),dist(x,y,by.shin_R)):1e3;
       if(min(l,r)<d*.56)id=l<r?'legL':'legR';
     }
     codes[i]=id;
   }
   // The outline at the top of the upraised forearm is shared with
   // the fringe. Carry the antialiased edge with the arm when it moves.
   if(key==='087@9/mira'){
     for(let x=183;x<=310;x++){
       for(let y=670;y<=800;y++){
         const j=(y-top)*width+x-left;
         if(codes[j]!=='armL')continue;
         for(let s=1;s<=5;s++){
           const t=j-s*width,c=raw[t];
           if(codes[t]!=='head'||(c&255)>232||(c&255)>192&&(c>>>8&255)<197)break;
           codes[t]='armL';
         }
         break;
       }
     }
   }
   // Assign small isolated islands on a shared silhouette to the adjacent
   // piece. A dark line from a bent leg should not be carried by the shirt.
   const seen=new Uint8Array(raw.length);
   for(let i=0;i<raw.length;i++){
     const code=codes[i];if(!code||seen[i])continue;
     const stack=[i],touch={};seen[i]=1;
     for(let j=0;j<stack.length;j++){
       const p=stack[j];
       for(const n of [p-width-1,p-width,p-width+1,p-1,p+1,p+width-1,p+width,p+width+1]){
         const q=codes[n];if(!q)continue;
         if(q!==code){touch[q]=(touch[q]||0)+1;continue}
         if(seen[n])continue;
         seen[n]=1;stack.push(n);
       }
     }
     if(stack.length>max(9,d*d*.0075))continue;
     const candidate=Object.keys(touch).sort((a,b)=>touch[b]-touch[a])[0];
     if(candidate||stack.length<d*.21)for(const p of stack)codes[p]=candidate;
   }
   for(let i=0;i<codes.length;i++)if(codes[i])add(codes[i],i);
   if(key==='079@17/vika'){
      // The raised forearm hides the centre of this braid. Continue only
      // the plait under that arm from unobstructed rows below the wrist.
      const centre=y=>405+(y-811)*.21;
      for(let y=799;y<=897;y++){
        const sy=899+Math.round(39*(1-Math.cos((y-890)*.065))*.5),cols=[];
        const off=(sy-top)*width-left;
        for(let x=386;x<472;x++)if(codes[off+x]==='plait')cols.push(x);
        if(!cols.length)continue;
        const mid=centre(y),r=17.4+3*Math.sin(.1*y);
        for(let x=round(mid-r);x<=mid+r;x++){
         const i=(y-top)*width+x-left;
         if(codes[i]==='plait'&&(raw[i]&255)>153)continue;
         const ix=round(unit(.5+(x-mid)*.365/r)*(cols.length-1));
         add('plait',i,raw[off+cols[ix]]|0xff000000);
        }
      }
      for(let y=881;y<898;y++)for(let x=388;x<460;x++){
        const i=(y-top)*width+x-left;
        if(codes[i]!=='plait'||(raw[i]&255)>148)continue;
        const sample=raw[i+width*13+4];
        if(sample>>>24===1)add('plait',i,sample|0xff000000);
      }
   }
   for(const id of ['head','trunk']){
     const pad=underlay(plane,spec,lib,zone,id);if(!pad)continue;
     const isHead=id==='head';
     if(isHead&&key==='087@9/mira'){
       for(let y=671;y<809;y++)for(let x=178;x<308;x++){
          const i=(y-top)*width+x-left;
          if(codes[i]!=='head'||(pad[i]>>>24)<175||(raw[i]&255)>130)continue;
          if(![i-1,i+1,i-2,i+2,i-width,i+width,i-width*2,i+width*2,i-width*3,i+width*3].some(k=>codes[k]==='armL'))continue;
          add('head',i,pad[i]|0xff000000);
       }
     }
     for(let i=0;i<pad.length;i++){
       const who=codes[i];if(!who||who===id||pad[i]>>>24<125)continue;
       if(who!=='armL'&&who!=='armR'&&who!=='cup'&&who!=='head')continue;
       const x=left+i%width,y=top+floor(i/width);
       if(!isHead&&y<ny-d*.03||isHead&&y>ny+d*.30)continue;
       add(id,i,pad[i]|0xff000000);
     }
   }
   // Colour samples around a covered shoulder/hip also provide a narrow
   // underlap. They never replace the pixels of a visible contour.
   const joints=[];
   for(const q of groups.values()){
     const link=q.link;
     if(!link||q.indices.length<16)continue;
     const {a,arm}=link;
     const r=arm?d*.108:d*.128;
     const [x,y]=a.pivot;
     let best=Infinity,paint;
     const A=x+a.vector[0]*.27,B=y+a.vector[1]*.27;
     for(const i of q.indices){
      const X=left+i%width,Y=top+floor(i/width),cost=(X-A)**2+(Y-B)**2;
      if(cost<best){paint=raw[i];best=cost}
     }
     if(paint!=null&&best<(r*1.5)**2)joints.push({name:a.name,paint,r});
   }
   const list=[];
   for(const q of groups.values()){
    if(!q.indices.length)continue;
    const id=q.id,pants=id==='pelvis'?zone.pants:null;
    const x=min(q.l-2,pants?pants[0]:1e5),y=min(q.t-2,pants?pants[1]:1e5);
    const w=max(q.r+2,pants?pants[0]+pants[2]:0)-x,h=max(q.b+2,pants?pants[1]+pants[3]:0)-y;
    const im=lib.canvas(w,h),g=im.getContext('2d'),data=g.createImageData(w,h),rgba=new Uint32Array(data.data.buffer);
    const offset=i=>left+i%width-x+(top+floor(i/width)-y)*w;
    for(const i of q.indices)rgba[offset(i)]=raw[i]|0xff000000;
    for(const [i,c] of q.patch)rgba[offset(i)]=c;
    g.putImageData(data,0,0);
    const tile={rect:[0,0,w,h]};
    const bone=q.link?.a.name||({head:'head',plait:'head',tail:'pelvis',pelvis:'pelvis',cup:'hand_R',wingL:'trunk',wingR:'trunk',shadow:'pelvis'})[id]||'trunk';
    const z=({cup:8,shadow:-4,wingL:-3,wingR:-3,plait:-2,tail:-2,pelvis:3,head:6,trunk:2})[id]??(q.link?.front?7:q.link?.arm?4:1);
    const piece={id,link:q.link,layer:{image:im},z,bone,x,y,w,h};
    if(pants){
      const [, , , ,split,fork,lh,rh]=pants,dx=pants[0]-x,dy=pants[1]-y;
      const anchor=p=>[p[0]-x,p[1]-y];
      const garment={kind:'trousers',styles:1,gain:1,size:[w,h],L:anchor(spec.points.hip_L),R:anchor(spec.points.hip_R),split:split+dx,fork:fork+dy,left:lh+dy,right:rh+dy};
      piece.garment=Wardrobe.mesh(garment,tile);
    }
    if(q.link||id==='trunk'){
     const step=max(2.5,min(8,d/14)),cols=max(3,ceil(w/step)),rows=max(3,ceil(h/step)),vertices=[],tri=[];
     for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
       const u=i*w/cols,v=j*h/rows,X=x+u,Y=y+v;
       const p={x:X-px,y:Y-py,X,Y,u,v};
       if(q.link){
         const {a,b,c}=q.link;
         const t=project(X,Y,a),f=project(X,Y,b),n=project(X,Y,c),r=max(1,d*(q.link.arm?.13:.17));
         const bend=dist(X,Y,a)-dist(X,Y,b),turn=dist(X,Y,b)-dist(X,Y,c);
         p.e=smooth(.5+bend/(r*1.38));
         p.k=smooth(.5+turn/(r*1.25))*smooth(f/b.length*1.5);
         if(t<0&&f<0)p.e=0;
         if(n>0&&f>b.length*.7)p.k=max(p.k,smooth(n/r));
         if(p.k>.65)p.e=1;
       }else p.e=smooth((project(X,Y,by.trunk)/d-.61)/.40);
       const n=vertices.length;vertices.push(p);
       if(i&&j){const a=n-cols-2;tri.push(a,a+1,n,a,n,n-1)}
     }
     piece.mesh={vertices,tri:new Uint16Array(tri),amount:1,epoch:0,tile};
    }
    list.push(piece);
   }
   return {list:list.sort((a,b)=>a.z-b.z),joints,arms,substitute:zone.substitute||[]};
 }

 function movePiece(piece,rig){
   const {mesh,id,link}=piece;
   if(!mesh)return;
   const base=link?.a||rig.spec.parts[0];
   const t=rig.point(base.name),mid=link?rig.point(link.b.name):rig.point('pelvis'),end=link&&rig.point(link.c.name);
   const pelvis=rig.spec.points.pelvis;
   const delta=P.wrap(mid[2]-t[2]),turn=end?P.wrap(end[2]-mid[2]):0;
   mesh.amount=abs(delta)+abs(turn)>.0001?1:0;
   if(!mesh.amount)return;
   for(const p of mesh.vertices){
      const ref=link?link.b.pivot:pelvis;
      let dx=p.X-ref[0],dy=p.Y-ref[1];
      if(p.k>0){
        const u=p.X-link.c.pivot[0],v=p.Y-link.c.pivot[1],r=turn*p.k;
        dx+=u*(cos(r)-1)-v*sin(r);dy+=v*(cos(r)-1)+u*sin(r);
      }
      const theta=t[2]+delta*p.e,c=cos(theta),s=sin(theta);
      p.x=mid[0]+c*dx-s*dy;p.y=mid[1]+s*dx+c*dy;
   }
   mesh.epoch++;
 }
 function renderPieces(g,state,plane,lib,a){
    const {rig}=state;
    const v=state.pieces??=build(state,plane,lib,a.cel);
    if(state.moved!==state.revision){
       for(const piece of v.list)movePiece(piece,rig);
       state.moved=state.revision;
    }
    if(!state.parts)state.parts=Object.fromEntries(rig.spec.parts.map(p=>[p.name,p]));
    const behind=new Set();
    for(const chain of v.arms){
      const side=chain.slice(-1),limb=chain.startsWith('leg')?'thigh_':'upper_arm_';
      if(abs(a.pose.angles[limb+side])>.025||abs(a.pose.angles[(limb==='thigh_'?'shin_':'forearm_')+side])>.025){
         coverLimb(g,state,lib,chain);if(v.substitute.includes(chain))behind.add(chain);
      }
    }
    for(const j of v.joints){
       if(abs(a.pose.angles[j.name]||0)<.02)continue;
       const [x,y]=rig.point(j.name),c=j.paint;
       g.beginPath();g.arc(x,y,j.r,0,Math.PI*2);g.fillStyle='rgb('+(c&255)+','+(c>>8&255)+','+(c>>16&255)+')';g.fill();
    }
    for(const p of v.list){
       if(behind.has(p.id))continue;
       if(p.mesh&&W.draw(g,p.layer,p.mesh))continue;
       const pivot=state.parts[p.bone].pivot,[x,y,theta]=rig.point(p.bone);
       g.save();g.translate(x,y);if(p.id!=='shadow')g.rotate(theta);
       g.translate(p.x-pivot[0],p.y-pivot[1]);
       if(p.garment)Wardrobe.adjust(p.garment,[a.pose.angles.thigh_L||0,a.pose.angles.thigh_R||0]);
       if(p.id==='head'&&a.pose.face){
          const faces=root.FaceKit||(typeof require==='function'&&require('./faces.js'));
          g.drawImage(faces.cel(p.layer.image,a.cel,a.pose.face,p.x,p.y),0,0)
       }else if(!(p.garment&&W.draw(g,p.layer,p.garment)))g.drawImage(p.layer.image,0,0);
       g.restore();
    }
 }
 function draw(g,a,state,plane,lib,opts){
    if(plane.sheet.shadow){
       const s=state.shadow??=shadowLayer(plane,state.spec,lib);
       if(s)g.drawImage(s.c,s.x,s.y);
    }
    if(state.stock){
     const skin=dressed(state,plane,lib);
     if(skin)B.draw(g,state.rig,skin.layers,skin.order,{fabric:state.graph,warp:W,celView:{cel:a.cel,points:state.spec.points}});
    }else renderPieces(g,state,plane,lib,a);
    if(a.tags!==false){
     const [x,y]=state.spec.points.pelvis;
     g.drawImage(plane.bitmap('labels'),plane.left-x,plane.top-y);
    }
 }
 const api={draw,build};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CelRig=api;
})(globalThis);

;
/* Renderer for the live editor, portable projects and frame export.
   No controls or selection frames are baked into output pixels. */
(function(root){
 'use strict';
 const mod=(v,f)=>v||require('./'+f+'.js');
 const K=mod(root.SceneKit,'scene-core'),P=mod(root.Pose,'pose'),B=mod(root.RigSprites,'bindings'),F=mod(root.Fabric,'fabric'),W=mod(root.RigWarp,'warp');
 const {min,max,ceil,floor,abs,hypot,cos,sin,atan2}=Math;
 function create(lib){
  W.setFactory(lib.canvas);
  const states=new Map(),textures=new Map(),fonts=new Map();
  const isZero=pose=>!pose.pins?.length&&!Object.values(pose.angles).some(t=>abs(t)>.000001);
  function actor(layer){
   const key=layer.id+'/'+(layer.cel||layer.model);
   let state=states.get(key);
   if(!state){
     const spec=lib.spec(layer),stock=!!(layer.cel&&lib.slot(layer.cel).data?.stock);
     const native=stock?lib.model(layer.model):spec,rig=K.skeleton(native);
     if(stock){rig.scale=spec.parts[0].length/native.parts[0].length;P.apply(rig,layer.pose)}
     const graph=spec.cel&&!stock?null:F.create(rig);
     state={rig,graph,spec,stock,first:true,revision:0,last:null};
     states.set(key,state);
   }
   return state;
  }
  function apply(state,a,reset=false){
   const {rig,graph}=state;
   const stamp=JSON.stringify([a.pose,a.x,a.y,a.angle,a.scale,a.flip]);
   if(state.last!==stamp||reset){
     P.apply(rig,a.pose);
     if(graph){
      if(reset||state.first){graph.reset();state.lastX=a.x;state.lastY=a.y;state.vx=0;state.vy=0}
      graph.wake();
     }
     state.revision++;state.last=stamp;
   }
   return state;
  }
  function tick(state,a,steps,pre=false){
   const {rig,graph}=state;if(!graph)return;
   const params={pins:a.pose.pins,gravity:0,strength:1,left:-1e5,top:-1e5,right:1e5,floor:1e5};
   let preRoll=pre||state.first;
   const it=preRoll?42:steps;
   if(!preRoll&&it<=0)return;
   const dx=(a.x-state.lastX)/it,dy=(a.y-state.lastY)/it;
   const vx=(dx*cos(a.angle)+dy*sin(a.angle))*(a.flip?-1:1)/a.scale,vy=(dy*cos(a.angle)-dx*sin(a.angle))/a.scale;
   state.lastX=a.x;state.lastY=a.y;
   for(let i=0;i<it;i++){
     if(graph.sleeping&&!graph.grab&&i>0)break;
     params.flowX=i?0:state.vx-vx;params.flowY=i?0:state.vy-vy;
     state.vx=vx;state.vy=vy;
     graph.step(1/120,params);
   }
   state.first=false;
  }
  function original(a){
    if(!a.cel)return false;
    const [x,y]=lib.spec(a).points.pelvis;
    return a.x===x&&a.y===y&&a.scale===1&&!a.flip&&!a.angle&&a.opacity===1&&a.visible&&isZero(a.pose);
  }
  function cel(g,a,state,sec,exact,opts){
    const plane=lib.plane(a.cel,sec);if(!plane)return;
    const [x,y]=state.spec.points.pelvis,l=plane.left-x,t=plane.top-y;
    if(!opts.still&&state.graph)tick(state,a,opts.steps||0,opts.reset);
    if(isZero(a.pose)&&!state.graph?.grab&&(exact||opts.reset||original(a)||!state.graph?.list.some(m=>m.amount>.12))){
     let bitmap=plane.bitmap(exact&&a.tags!==false?'full':a.tags===false?'art':'cut');
     if(a.pose.face)bitmap=mod(root.FaceKit,'faces').cel(bitmap,a.cel,a.pose.face,plane.left,plane.top);
     g.drawImage(bitmap,l,t);
     return;
    }
    const puppet=root.CelRig||(typeof require==='function'?require('./cel-rig.js'):null);
    puppet.draw(g,a,state,plane,lib,opts);
  }
  function matrix(g,l){g.translate(l.x,l.y);g.rotate(l.angle);g.scale(l.flip?-l.scale:l.scale,l.scale)}
  function text(g,a,draw=true){
    const lines=a.text.split('\n'),size=a.size,dy=size*1.2;
    g.font='bold '+size+'px -apple-system, BlinkMacSystemFont, Arial, sans-serif';
    g.textAlign='center';g.textBaseline='middle';
    g.lineJoin='round';g.lineWidth=size*.13;g.strokeStyle='#1b132b';g.fillStyle=a.color;
    let w=0;
    for(const [j,value]of lines.entries()){
     const y=(j-(lines.length-1)/2)*dy;
     w=max(w,g.measureText(value).width);
     if(draw){if(a.stroke)g.strokeText(value,0,y);g.fillText(value,0,y)}
    }
    const box=[-w/2-4,-dy*lines.length/2,w/2+4,dy*lines.length/2];
    fonts.set(a.id,box);return box;
  }
  function paint(g,a,sec=0,opts={}){
   if(!a.visible||a.opacity<=0)return;
   g.save();g.globalAlpha*=a.opacity;matrix(g,a);
   if(a.type==='actor'){
      const state=apply(actor(a),a,opts.reset);
      if(a.cel)cel(g,a,state,sec,opts.exact,opts);
      else{
       const skin=lib.art(a.model);if(skin){
        if(!opts.still)tick(state,a,opts.steps||0,opts.reset);
        B.draw(g,state.rig,skin.layers,skin.order,{fabric:state.graph,warp:W});
       }
      }
   }else if(a.type==='image'){
    const im=lib.image(a.asset);if(im)g.drawImage(im,-im.width/2,-im.height/2);
   }else if(a.type==='text')text(g,a);
   g.restore();
  }
  function camera(g,c){g.translate(c.camera.x,c.camera.y);g.scale(c.camera.z,c.camera.z)}
  function background(g,f,c,sec){
   const b=c.bg;
   if(b.kind==='color'){g.fillStyle=b.color;g.fillRect(0,0,f.width,f.height)}
   if(b.kind==='set'||b.kind==='image'){
     g.save();camera(g,c);
     if(b.kind==='set'){
      const im=lib.plane(b.ref,sec),site=b.fit&&K.backdrops.find(s=>s.ref===b.ref);
      if(im&&site)g.drawImage(im.bitmap(),...K.crop(site,f.width,f.height),0,0,f.width,f.height);
      else if(im)g.drawImage(im.bitmap(),0,0);
     }else{
      const im=lib.image(b.asset);
      if(im){
        const scale=max(f.width/im.width,f.height/im.height),w=im.width*scale,h=im.height*scale;
        g.drawImage(im,(f.width-w)*.5,(f.height-h)*.5,w,h);
      }
     }
     g.restore();
   }
  }
  function draw(g,f,c,sec=0,opts={}){
    sec+=c.offset||0;
    if(!opts.overlay)g.clearRect(0,0,f.width,f.height);
    g.save();g.beginPath();g.rect(0,0,f.width,f.height);g.clip();
    if(!opts.overlay)background(g,f,c,sec);
    camera(g,c);
    const exact=c.bg.kind==='set'&&c.layers.filter(l=>l.cel?.startsWith(c.bg.ref+'/')).every(original);
    const q={...opts,exact};
    for(const a of c.layers)paint(g,a,sec,q);
    g.restore();
  }
  function sample(g,f,t,opts={}){
    const v=K.at(f,t);
    if(v)draw(g,f,v.content,v.seconds,opts);
    return v;
  }
  function bounds(a){
    if(a.type==='image'){
     const im=lib.image(a.asset);return im?[-im.width/2,-im.height/2,im.width/2,im.height/2]:[-20,-20,20,20];
    }
    if(a.type==='text')return fonts.get(a.id)||[-35,-25,35,25];
    const spec=lib.spec(a),[x,y]=spec.points.pelvis;
    return spec.visual.sourceBounds.map((v,i)=>v-(i%2?y:x));
  }
  function reset(){states.clear();textures.clear();fonts.clear()}
  return {actor,apply,tick,paint,draw,sample,original,bounds,reset,states,lib};
 }
 const api={create};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SceneDraw=api;
})(globalThis);

;
/* A face changes at a key boundary. Cutting in the middle of a transition
   also cuts its easing curve and, for filmed cels, advances the exposure.
   Every edit returns a new key array, so a failed operation is atomic. */
(function(root){
 'use strict';
 const P=root.Pose||(typeof require==='function'&&require('./pose.js'));
 const S=root.SceneKit||(typeof require==='function'&&require('./scene-core.js'));
 const clamp=(v,l,h)=>Math.max(l,Math.min(v,h)),eps=1e-7;
 function stamp({film,solo=false,time,scope='key',fps=film.fps,id='',apply}){
   if(!film.keys.length)return null;
   const original=film.keys;
   const duration=solo?P.duration:S.duration;
   const total=duration(film),at=solo?P.at:S.at;
   const first=at(film,time),index=first.index;
   const head=S.start(film,index);
   // For a key starting between output samples, edit the first sample of
   // that key. A viewer exactly on a key must never edit the preceding key.
   const sample=Math.max(Math.ceil(head*fps-eps),Math.floor(time*fps+eps));
   const t=scope==='all'||first.fraction<eps?head:Math.max(head,Math.min(total,sample/fps));
   const cuts=[];
   if(scope!=='all'){
     const end=head+original[index].dt;
     if(t>head+eps&&t<end-eps)cuts.push(t);
     const stop=(sample+1)/fps;
     if(scope==='frame'&&stop<end-eps&&stop<total-eps)cuts.push(stop);
   }
   if(original.length+cuts.length>4096)throw Error('В проекте нет места для дополнительных ключей');
   const draft={...film,keys:original.slice()};
   let pos=index;
   // Split in descending order. q comes from the original trajectory, so
   // rotating limbs, eased values and sub-frame offsets are sampled once.
   if(cuts.length)draft.keys[pos]={...original[pos]};
   for(let cut of cuts.reverse()){
     const i=solo?P.split(draft,cut):S.split(draft,cut,null,true);
     if(i<0)throw Error('Не получилось разделить переход в этой точке');
     if(Math.abs(t-cut)<eps)pos=i
   }
   let n=0;
   for(let i=0;i<draft.keys.length;i++){
      if(scope!=='all'&&i!==pos)continue;
      const k=draft.keys[i];
      const layer=solo?null:k.content.layers.find(a=>a.id===id&&a.type==='actor'&&!a.locked);
      if(!solo&&!layer)continue;
      const pose=solo?k.pose:layer.pose;
      const next=apply(pose.face);
      if(JSON.stringify(next)===JSON.stringify(pose.face))continue;
      const p={...pose};
      if(next)p.face=structuredClone(next);else delete p.face;
      draft.keys[i]=solo?{...k,pose:p}:{...k,content:{...k.content,layers:k.content.layers.map(a=>a===layer?{...a,pose:p}:a)}};
      n++;
   }
   if(!n)return null;
   const clock=scope==='all'?time:t;
   return {keys:draft.keys,which:pos,clock,n,inserted:draft.keys.length-original.length}
 }
 const api={stamp};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FaceTime=api;
})(globalThis);

;
/* Separate scene drafts from the single-actor poses. Projects live in the
   browser's local database. File export also works with storage disabled. */
(function(root){
 const dbName='cova-film-desk',cache=new Map();
 let database,writing=Promise.resolve();
 async function open(){
   if(database)return database;
   database=new Promise((resolve,reject)=>{
    try{
     const req=indexedDB.open(dbName,1);
     req.onupgradeneeded=()=>{const db=req.result;db.createObjectStore('projects',{keyPath:'id'});db.createObjectStore('shelf',{keyPath:'id'})};
     req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result);
    }catch(e){reject(e)}
   });
   return database;
 }
 async function save(id,project){
   const item={id,title:project.name,when:Date.now(),n:project.keys.length};
   cache.set(id,{...item,project});
   const write=async()=>{
     const db=await open();
     return new Promise((ok,fail)=>{
       const t=db.transaction(['projects','shelf'],'readwrite');
       t.oncomplete=()=>ok();t.onerror=t.onabort=()=>fail(t.error);
       t.objectStore('projects').put({id,project});t.objectStore('shelf').put(item);
     });
   };
   const task=writing.then(write,write);writing=task.catch(()=>{});await task;
   if(cache.get(id)?.project===project)cache.delete(id);
   return item;
 }
 async function get(store,key){
  const db=await open();
  return new Promise((ok,fail)=>{
   const pool=db.transaction(store).objectStore(store);
   const req=key?pool.get(key):pool.getAll();
   req.onsuccess=()=>ok(req.result);req.onerror=()=>fail(req.error)
  })
 }
 async function list(){
  let items=[];try{items=await get('shelf')}catch{}
  const bag=new Map(items.map(t=>[t.id,t]));
  for(const [id,t]of cache)bag.set(id,t);
  return [...bag.values()].sort((a,b)=>b.when-a.when);
 }
 async function load(id){
  const d=cache.get(id)||await get('projects',id);if(!d)throw Error('Проект не найден');return structuredClone(d.project);
 }
 async function remove(id){
  const op=async()=>{
   try{
    const db=await open();
    await new Promise((ok,fail)=>{
      const t=db.transaction(['projects','shelf'],'readwrite');
      t.oncomplete=()=>ok();t.onerror=t.onabort=()=>fail(t.error);
      t.objectStore('projects').delete(id);t.objectStore('shelf').delete(id);
    })
   }catch(e){if(!cache.has(id))throw e}
   cache.delete(id);
  };
  const task=writing.then(op,op);writing=task.catch(()=>{});await task;
 }
 root.SceneProjects={save,load,list,remove};
})(globalThis);

;
/* The stage is one continuous interaction surface. Pointer capture keeps a
   gesture attached to its initial actor, even while it crosses another. */
(function(root){
 'use strict';
 const {max,min,hypot,cos,sin,atan2,PI,abs}=Math;
 const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);
 function bind(ui){
  const {canvas,draw,read}=ui,K=SceneKit,P=Pose;
  const probe=document.createElement('canvas');probe.width=probe.height=1;
  const ink=probe.getContext('2d',{willReadFrequently:true});
  const touches=new Map(),layer=t=>read().content.layers.find(q=>q.id===t?.target?.id);
  let pressed=null,pending=null,hover=null,lastHint='',pointer=0,batch=null;
  const selected=()=>read().content.layers.find(t=>t.id===read().selected);
  const screen=t=>read().view[2]/max(1,canvas.getBoundingClientRect().width)/read().content.camera.z*t;
  const point=e=>{
    const {view,content:{camera:c}}=read(),rect=canvas.getBoundingClientRect();
    return [(view[0]+(e.clientX-rect.left)/rect.width*view[2]-c.x)/c.z,(view[1]+(e.clientY-rect.top)/rect.height*view[3]-c.y)/c.z];
  };
  function activeRig(a){return draw.apply(draw.actor(a),a)}
  function rect(a){
    const [l,t,r,b]=draw.bounds(a),points=[[l,t],[r,t],[l,b],[r,b]].map(p=>K.world(a,...p));
    if(a.type==='actor'){
      const {rig}=activeRig(a);
      for(const q of rig.spec.parts){
       const [x,y]=P.jointTip(rig,q);
       points.push(K.world(a,x,y));
      }
    }
    const x=points.map(p=>p[0]),y=points.map(p=>p[1]);
    return [min(...x),min(...y),max(...x),max(...y)];
  }
  function handles(a){
    if(!a||!a.visible||a.locked||!read().dots||a.type!=='actor')return [];
    const {rig}=activeRig(a),dots=[];
    for(let b of rig.spec.parts){
      const end=/^(hand|foot)_/.test(b.name);
      if(!end&&!/^(forearm|shin)_/.test(b.name))continue;
      const p=K.world(a,...rig.point(b.name)),u=b.name.slice(-1);
      const label=end?human(b.name):human((b.name.startsWith('shin')?'knee_':'elbow_')+u);
      dots.push({p,h:[...p],end,r:screen(end?7:5.5),kind:end?'ik':'turn',bone:end?b.name:b.parent,label,hinge:!end});
    }
    for(let i=0;i<9;i++)for(let j=0;j<dots.length;j++)for(let n=0;n<j;n++){
      const a=dots[j],b=dots[n],d=dist(a.h,b.h),minD=a.r+b.r+screen(2);
      if(d>=minD)continue;
      const k=(minD-d)*.5,u=d<.001?k:k*(a.h[0]-b.h[0])/d,v=d<.001?0:k*(a.h[1]-b.h[1])/d;
      a.h[0]+=u;b.h[0]-=u;a.h[1]+=v;b.h[1]-=v;
    }
    return dots;
  }
  function shape(a,w,sec){
    if(!a.visible||a.opacity<=0||a.locked)return false;
    const [x,y]=K.local(a,...w);
    if(a.cel&&Object.values(a.pose.angles).every(n=>!n)&&!a.pose.pins?.length){
      const [px,py]=draw.lib.spec(a).points.pelvis;
      return draw.lib.plane(a.cel,sec)?.hit(x+px,y+py,a.tags!==false);
    }
    if(a.type==='text'){
     const [l,t,r,b]=draw.bounds(a);return x>=l&&x<=r&&y>=t&&y<=b;
    }
    ink.setTransform(1,0,0,1,0,0);ink.clearRect(0,0,1,1);ink.translate(.5-w[0],.5-w[1]);
    draw.paint(ink,a,sec,{still:true});return ink.getImageData(0,0,1,1).data[3]>35;
  }
  function limbAt(a,p,touch){
   const state=activeRig(a),{rig,graph}=state,[x,y]=K.local(a,...p);
   const sc=screen(touch?12:7)/a.scale;
   if(graph){
    for(const q of a.pose.pins||[]){
      const n=graph.byId[q.id]?.nodes[q.i];
      if(n&&dist([x,y],[n.x,n.y])<sc)return {kind:'pin',bone:graph.byId[q.id].f.bone,pin:q,node:q.i,net:q.id,label:human(q.id)};
    }
   }
   const [hx,hy]=P.jointTip(rig,rig.spec.parts[1]),faceRadius=rig.spec.parts[1].radius*rig.scale;
   const face=hypot(x-hx,y-hy);
   const cup=a.cel?draw.lib.slot(a.cel).data.cup:null;
   if(cup&&!a.pose.angles.hand_R){
     const [px,py]=state.spec.points.pelvis;
     if(hypot(x+px-cup[0],y+py-cup[1])<.114*state.spec.extent)return {kind:'ik',bone:'hand_R',contact:true,label:'Кружка'};
   }
   if(rig.spec.visual.drawOrder){
     const skin=draw.lib.art(a.model);
     if(skin)for(const id of skin.order.slice().reverse()){
       ink.setTransform(1,0,0,1,0,0);ink.clearRect(0,0,1,1);ink.translate(.5-x,.5-y);
       RigSprites.draw(ink,rig,skin.layers,[id],{fabric:graph,warp:RigWarp});
       if(ink.getImageData(0,0,1,1).data[3]<50)continue;
       const b=rig.spec.visual.extras.find(t=>t.id===id)?.bone||id;
       if(graph?.byId[id]){
         const h=graph.nearest(id,x,y),f=graph.byId[id].f;
         if(h&&h.node.w>.15&&(!f.kind.includes('hair')||face>faceRadius*.71))return {kind:'pin',bone:b,node:h.i,net:id,label:human(id)};
       }
       if(b==='trunk'||b==='pelvis')return null;
       if(/^(forearm|hand|foot|shin)_/.test(b))return {kind:'ik',bone:b,contact:true,label:human(id)};
       return {kind:'turn',bone:b,label:human(b)};
     }
   }
   let best=null,cost=Infinity;
   for(const b of rig.spec.parts){
     if(!/^(hand|foot|forearm|shin|thigh|upper_arm)_/.test(b.name))continue;
     const [u,v]=rig.point(b.name),[r,t]=P.jointTip(rig,b);
     const s=K.clamp(((x-u)*(r-u)+(y-v)*(t-v))/(hypot(r-u,t-v)**2||1),0,1);
     const d=hypot(x-u-s*(r-u),y-v-s*(t-v));
     const rate=d/(max(3,b.width*rig.scale*.64)+sc*.23);
     if(rate<1&&rate<cost){best=b;cost=rate}
   }
   if(best){
     const id=best.name;
     return {kind:/^(hand|foot|forearm|shin)/.test(id)?'ik':'turn',bone:id,contact:true,label:human(id)};
   }
   if(face<faceRadius*1.45)return {kind:'turn',bone:'head',label:'Голова'};
   return null;
  }
  const busy=a=>Array.from(touches.values()).some(t=>t.target.id===a.id);
  function pick(w,touch=false){
   const {content,sec}=read(),a=selected();
   if(a&&a.visible&&!a.locked&&!busy(a)){
    const h=handles(a).map(d=>({...d,d:dist(w,d.h)})).sort((x,y)=>x.d-y.d)[0];
    if(h&&h.d<h.r+screen(touch?6:3))return {...h,id:a.id};
   }
   for(const q of content.layers.slice().reverse()){
     if(read().dub&&q.id!==read().dub||busy(q)||!shape(q,w,sec+(content.offset||0)))continue;
     const hit=q.type==='actor'?limbAt(q,w,touch):null;
     return {id:q.id,...(hit||{kind:'move',label:q.title,bone:'trunk'})};
   }
   if(a&&!a.locked&&a.visible&&!busy(a))return {id:a.id,bg:true,kind:'move',label:a.title,bone:'trunk'};
   return null;
  }
  function hint(){
    const {recording,playing,content}=read(),a=selected();
    const active=pressed?.moved?pressed.target:pending?.target;
    let v=read().dub?'Ведите слой «'+a?.title+'». Остальные слои повторят свои движения.':touches.size>1?'Одновременное движение · '+touches.size+' слоя':recording?'Запись всех слоёв. Двигайте персонажей.':playing?'Коснитесь сцены, чтобы остановить просмотр.':
      active?active.label+(pressed?.moved?' · отпустите, чтобы зафиксировать':' · укажите новое место'):
      !content.layers.length?'Добавьте персонажа, надпись или изображение.':
      a?.locked?'Слой закреплён. Снимите замок, чтобы изменить его.':
      !a?.visible&&a?'Слой скрыт. Включите видимость, чтобы изменить его.':
      hover&&!hover.bg?hover.label+(hover.kind==='move'?' · перетащите целиком':hover.kind==='pin'?' · потяните край':' · потяните или укажите цель вторым нажатием'):
      'Тяните за корпус или сустав. Можно нажать на деталь, затем на новое место.';
    if(v!==lastHint){$('sHint').textContent=v;lastHint=v}
    $('sHint').dataset.active=String(!!active);
    $('sCancel').hidden=!pending;
    canvas.style.cursor=pressed?.moved?'grabbing':pending?'crosshair':hover?.kind==='move'&&!hover.bg?'move':'grab';
  }
  function start(t){
    const a=layer(t),hit=t.target;
    if(!a||a.locked||!a.visible)return;
    batch??=ui.begin();t.initial=K.clone(a);
    if(hit.kind==='move'){t.rect=rect(a);return}
    const {rig,graph}=activeRig(a),origin=hit.p||t.p;
    const [u,v]=K.local(a,...origin);
    if(hit.kind==='pin'){
      const node=graph.byId[hit.net].nodes[hit.node];
      graph.pick(hit.net,node.x,node.y,hit.node);
      t.graph=graph;t.pinAt=[node.x,node.y];return;
    }
    t.solve=P.begin(rig,a.pose,hit.bone,u,v,hit.kind==='turn'?'turn':'auto',true,{contact:!!hit.contact,hinge:!!hit.hinge,lever:screen(9)/a.scale});
    t.local=[u,v];
  }
  function update(t,w){
    if(!t.initial)start(t);
    const a=layer(t),origin=t.initial;
    if(!a||!origin)return;
    if(t.target.kind==='move'){
      const [l,u,r,b]=t.rect,{film:f,content:{camera:c}}=read();
      const dx=w[0]-t.p[0],dy=w[1]-t.p[1];
      const margin=max(14,screen(18));
      a.x=origin.x+K.clamp(dx,min(0,-c.x/c.z+margin-r),max(0,(f.width-c.x)/c.z-margin-l));
      a.y=origin.y+K.clamp(dy,min(0,-c.y/c.z+margin-b),max(0,(f.height-c.y)/c.z-margin-u));
    }else{
      const [x,y]=K.local(a,...w),[bx,by]=K.local(a,...t.p);
      if(t.graph)t.graph.move(t.pinAt[0]+x-bx,t.pinAt[1]+y-by);
      else if(t.solve){
        const solved=t.solve.move(t.local[0]+x-bx,t.local[1]+y-by);
        // A gesture is relative to pointer-down. During a pass the other
        // joints keep advancing, so do not restore them from pointer-down.
        if(!read().dub)a.pose=solved;
        else for(const k of t.solve.channels){
          if(!(k in a.pose.angles))continue;
          a.pose.angles[k]=solved.angles[k];
          if(solved.bends?.[k])(a.pose.bends??={})[k]=solved.bends[k];
          else if(a.pose.bends)delete a.pose.bends[k];
        }
      }
    }
    ui.motion();hint();
  }
  function pinTo(a,pin){
    if(!a||!pin)return;
    const pins=a.pose.pins.filter(p=>p.id!==pin.id||p.i!==pin.i);
    if(pins.length<128)pins.push(pin);
    a.pose.pins=pins;
  }
  function recordingFrame(){
    if(!Array.from(touches.values()).some(t=>t.graph))return read().content;
    const c=K.clone(read().content);
    for(const t of touches.values())if(t.graph)pinTo(c.layers.find(a=>a.id===t.target.id),t.graph.hold());
    return c;
  }
  function settle(t,keep=true){
    if(t.graph){
     if(keep)pinTo(layer(t),t.graph.hold());
     t.graph.release();t.graph.wake();
    }
    if(!touches.size&&batch){const before=batch;batch=null;ui.finish(before,keep)}
  }
  function cancel(){
    const gestures=[...touches.values()],was=!!pending||!!gestures.length;
    touches.clear();pressed=pending=hover=null;
    for(const t of gestures){
      if(canvas.hasPointerCapture(t.pointer))canvas.releasePointerCapture(t.pointer);
      if(t.graph){t.graph.release();t.graph.wake()}
    }
    if(batch){const before=batch;batch=null;ui.finish(before,false)}
    if(read().open){hint();ui.repaint()}return was;
  }
  canvas.addEventListener('pointerdown',e=>{
   if(!read().open||e.button!==0||touches.has(e.pointerId)||read().busy)return;
   const caught=read().playing;ui.stopHere();const p=point(e);
   const target=pending?.target||pick(p,e.pointerType!=='mouse');
   if(!target)return;
   const chosen=read().selected!==target.id;
   ui.select(target.id,target.bone);
   const multi=touches.size>0;
   if(multi)for(const v of touches.values())v.multi=true;
   pressed={pointer:e.pointerId,p:pending?.p||p,orig:p,origin:[e.clientX,e.clientY],pointerType:e.pointerType,moved:false,chosen,caught,target,two:!!pending,multi};
   touches.set(e.pointerId,pressed);pending=null;hover=null;
   canvas.setPointerCapture(e.pointerId);e.preventDefault();hint();ui.repaint();
  });
  canvas.addEventListener('pointermove',e=>{
    if(!read().open||read().busy)return;
    const t=touches.get(e.pointerId);
    if(!t){
      if(touches.size||e.pointerType!=='mouse'||e.buttons||pending||read().playing)return;
      if(pointer)cancelAnimationFrame(pointer);
      pointer=requestAnimationFrame(()=>{
       pointer=0;
       if(!read().open||touches.size||pending||read().busy||read().playing)return;
       const q=pick(point(e));hover=q;hint();
      });
      return;
    }
    if(!t.moved&&dist([e.clientX,e.clientY],t.origin)<(e.pointerType==='mouse'?3:6))return;
    t.moved=true;update(t,point(e));
  });
  canvas.addEventListener('pointerup',e=>{
    const t=touches.get(e.pointerId);
    if(!t)return;
    const w=point(e),a=layer(t);
    if(t.moved||t.two){
      if(t.moved||dist(t.p,w)>=screen(5))update(t,w);
    }else if(!t.multi&&!t.caught&&t.target.bg&&a){
      const [l,u,r,b]=rect(a);t.p=[(l+r)/2,(u+b)/2];update(t,w);
    }else if(!t.multi&&t.target.pin&&a){
      batch??=ui.begin();a.pose.pins=a.pose.pins.filter(q=>q!==t.target.pin);activeRig(a).graph.wake();
    }else if(!t.multi&&!t.caught&&t.target.kind!=='move'&&(!t.chosen||t.target.h||t.target.end))pending=t;
    touches.delete(e.pointerId);pressed=Array.from(touches.values()).at(-1)||null;
    if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
    settle(t);
    if(pressed&&pressed.target.id!==read().selected)ui.select(pressed.target.id,pressed.target.bone);
    hint();ui.repaint();
  });
  canvas.addEventListener('pointerleave',()=>{hover=null;hint()});
  for(let k of ['pointercancel','lostpointercapture'])canvas.addEventListener(k,e=>{if(touches.has(e.pointerId))cancel()});
  canvas.addEventListener('contextmenu',e=>{e.preventDefault();cancel()});
  window.addEventListener('blur',()=>{if(read().open)cancel()});
  document.addEventListener('pointerdown',e=>{if(read().open&&e.target!==canvas&&e.target!==$('sCancel')&&(pending||pressed))cancel()},true);
  function overlay(g){
   const {content:c,dots,playing}=read(),a=selected();
   if(!a||!a.visible||playing||a.locked)return;
   g.save();g.translate(c.camera.x,c.camera.y);g.scale(c.camera.z,c.camera.z);
   const circle=(x,y,r,color,fill,width=1.7)=>{
     g.beginPath();g.arc(x,y,r,0,PI*2);g.fillStyle=fill;g.fill();g.lineWidth=screen(width);g.strokeStyle=color;g.stroke()
   };
   if(dots){
    const [x,y,r,b]=rect(a);
    g.setLineDash([screen(4),screen(5)]);g.lineWidth=screen(1.2);g.strokeStyle='#7d5fe995';g.strokeRect(x,y,r-x,b-y);g.setLineDash([]);
   }
   for(const t of handles(a)){
    const isHot=(pending||pressed)?.target?.bone===t.bone;
    const col=isHot?'#e77527':t.end?'#6d4cda':'#5f558a';
    if(dist(t.p,t.h)>screen(1)){g.beginPath();g.moveTo(...t.p);g.lineTo(...t.h);g.strokeStyle='#524576';g.stroke()}
    circle(...t.h,t.r+screen(.6),'#ffffffee','#ffffffdc',3);
    circle(...t.h,t.r,col,'#ffffffde',1.55);
    if(t.end||isHot)circle(...t.h,t.r*.48,col,col,.3);
   }
   if(a.type==='actor'&&a.pose.pins?.length)for(const pin of a.pose.pins){
     const p=activeRig(a).graph?.byId[pin.id]?.nodes[pin.i];
     if(p)circle(...K.world(a,p.x,p.y),screen(5.5),'#884617','#ffb875')
   }
   if(pending)circle(...pending.p,screen(11),'#ed8433','#fdab481d',1.7);
   g.restore();
  }
  return {cancel,overlay,handles,point,pick,rect,hint,recordingFrame,get moving(){return Array.from(touches.values()).some(t=>t.moved)}};
 }
 root.SceneInput={bind};
})(globalThis);

;
/* Offline, fixed-step, full-size scene output. The encoder owns its own
   simulation and never records editor controls, playback speed or the screen. */
(function(root){
 'use strict';
 const {min,max,round,ceil,floor}=Math,us=s=>round(s*1e6),sleep=()=>new Promise(r=>setTimeout(r,0));
 function check(signal){
   if(signal?.aborted)throw new DOMException('Экспорт остановлен','AbortError');
 }
 const png=canvas=>new Promise((res,rej)=>canvas.toBlob(b=>b?res(b):rej(Error('Не удалось записать PNG')),'image/png'));
 async function videoConfig(w,h,fps){
  if(typeof VideoEncoder==='undefined'||typeof VideoFrame==='undefined')return;
  // Baseline profile, 4:2:0, padded on the bottom/right for an odd-sized project.
  const common={width:w,height:h,framerate:fps,bitrate:round(min(48000000,max(1900000,w*h*max(12,fps)*.44))),
    latencyMode:'realtime',avc:{format:'avc'}};
  const blocks=ceil(w/16)*ceil(h/16),level=blocks>8704||blocks*fps>522240?'34':blocks>8192||blocks*fps>245760?'2a':'28';
  for(const profile of ['4200','4d00','6400']){
   for(const accel of ['prefer-software','no-preference']){
    const cfg={...common,codec:'avc1.'+profile+level,hardwareAcceleration:accel};
    try{if((await VideoEncoder.isConfigSupported(cfg)).supported)return cfg}catch{}
   }
  }
 }
 async function audioConfig(){
   if(typeof AudioEncoder==='undefined'||typeof AudioData==='undefined')return;
   for(const codec of ['mp4a.40.2','opus']){
     const cfg={codec,sampleRate:codec==='opus'?48000:44100,numberOfChannels:2,bitrate:160000};
     try{if((await AudioEncoder.isConfigSupported(cfg)).supported)return cfg}catch{}
   }
 }
 function audioInfo(f,lib,enabled){
   const a=f.audio;
   if(!enabled||!a||a.muted||a.volume<=0)return null;
   const pack=a.source?lib.pack(a.source):null,native=pack?.sound;
   const end=SceneKit.nativeSoundEnd(f,pack);
   const data=SceneMedia.b64(native?native.bytes:f.assets[a.asset].split(',')[1]);
   return {native,data,end,copy:native&&a.volume===1&&a.offset===0,offset:a.offset,level:a.volume};
 }
 // WebKit may hand WebCodecs an entire MPEG-4 ES_Descriptor. The MP4
 // muxer builds that envelope itself and needs only DecoderSpecificInfo
 // (AAC AudioSpecificConfig). A second envelope makes the sound unreadable.
 function audioDescription(meta){
   const d=meta?.decoderConfig;
   if(!d?.description||!d.codec?.startsWith('mp4a'))return meta;
   const b=new Uint8Array(d.description);
   if(b.length<20||b[0]!==3)return meta;
   function entry(pos,tag,limit){
     if(b[pos++]!==tag)return null;
     let len=0;
     for(let k=0;k<4&&pos<limit;k++){
       const n=b[pos++];len=len*128+(n&127);
       if(!(n&128))return pos+len<=limit?{from:pos,end:pos+len}:null;
     }
   }
   const es=entry(0,3,b.length);if(!es)return meta;
   let p=es.from+3,flags=b[p-1];
   if(flags&128)p+=2;
   if(flags&64)p+=1+b[p];
   if(flags&32)p+=2;
   const cfg=entry(p,4,es.end);
   if(!cfg||b[cfg.from]!==64)return meta;
   const a=entry(cfg.from+13,5,cfg.end);
   if(!a||a.end-a.from<2)return meta;
   return {...meta,decoderConfig:{...d,description:b.slice(a.from,a.end)}}
 }
 async function writeAudio(track,mux,config,duration,signal){
   if(!track)return;
   const {native,data,offset,level}=track;
   if(track.copy){
    // These packets start at t=0 and are already AAC. Preserve the bitstream.
    const {rate,channels,description,codec,samples}=native;
    duration=max(duration,track.end);
    const decoderConfig={codec,sampleRate:rate,numberOfChannels:channels,description:SceneMedia.b64(description)};
    for(const [at,n,pts,len] of samples){
     const t=us(pts/rate);
     if(t>=us(duration))break;
     mux.addAudioChunkRaw(data.subarray(at,at+n),'key',t,min(us((pts+len)/rate),us(duration))-t,pts===0?{decoderConfig}:undefined);
    }
    return;
   }
   // Mix gain and offset sample-by-sample. Avoid allocating a second full
   // length decoded stereo buffer, especially for a long held shot.
   check(signal);
   const rate=config.sampleRate,step=config.codec==='opus'?960:1024;
   const context=new OfflineAudioContext(2,1,rate);
   const sample=await context.decodeAudioData(data.slice().buffer);
   const left=sample.getChannelData(0),right=sample.numberOfChannels>1?sample.getChannelData(1):left;
   let fault,firstTime=null;
   const enc=new AudioEncoder({error:e=>fault=e,output:(chunk,meta)=>{
    if(fault)return;
    try{
     firstTime??=chunk.timestamp;
     const buf=new Uint8Array(chunk.byteLength);chunk.copyTo(buf);
     const t=chunk.timestamp-firstTime;
     if(t<us(duration))mux.addAudioChunkRaw(buf,chunk.type,t,min(us(duration)-t,chunk.duration||us(step/rate)),audioDescription(meta));
    }catch(e){fault=e}
   }});
   try{
    enc.configure(config);
    const ofs=round(offset*rate),limit=round(duration*rate);
    for(let i=0;i<limit;i+=step){
     check(signal);if(fault)throw fault;
     const bytes=new Float32Array(step*2);
     for(let j=0,p=i-ofs;j<step&&i+j<limit;j++,p++)if(p>=0&&p<left.length){bytes[j]=left[p]*level;bytes[j+step]=right[p]*level}
     const d=new AudioData({format:'f32-planar',numberOfFrames:step,numberOfChannels:2,sampleRate:rate,timestamp:us(i/rate),data:bytes});
     try{enc.encode(d)}finally{d.close()}
     while(!fault&&enc.encodeQueueSize>32){check(signal);await sleep()}
    }
    if(!fault)await enc.flush();if(fault)throw fault;
   }finally{if(enc.state!=='closed')enc.close()}
 }
 async function writer(w,h,fps,duration,track,signal){
    const vc=await videoConfig(w,h,fps);
    const portable=()=>root.PortableMovie({w,h,fps,track,signal,total:round(duration*fps)});
    if(!vc&&root.PortableMovie)return portable();
    if(!vc)throw Error('В этом браузере нет кодировщика H.264 для размера сцены. Попробуйте Chrome или выберите PNG.');
    const ac=track&&!track.copy?await audioConfig():null;
    if(track&&!track.copy&&!ac&&root.PortableMovie)return portable();
    if(track&&!track.copy&&!ac)throw Error('Не удалось запустить кодировщик звука. Попробуйте Chrome или снимите галочку звука.');
    const target=new Mp4Muxer.ArrayBufferTarget();
    const audio=track?{codec:ac?.codec==='opus'?'opus':'aac',numberOfChannels:ac?.numberOfChannels||track.native.channels,sampleRate:ac?.sampleRate||track.native.rate}:undefined;
    const mux=new Mp4Muxer.Muxer({target,video:{codec:'avc',width:w,height:h,frameRate:fps},audio,fastStart:'in-memory',firstTimestampBehavior:'offset'});
    await writeAudio(track,mux,ac,duration,signal);
    check(signal);
    let fault;
    const enc=new VideoEncoder({error:e=>fault=e,output:(chunk,meta)=>{
      if(fault)return;
      try{mux.addVideoChunk(chunk,meta)}catch(e){fault=e}
    }});
    enc.configure(vc);
    async function add(c,i){
      if(fault)throw fault;
      const t=us(i/fps);
      const frame=new VideoFrame(c,{timestamp:t,duration:us((i+1)/fps)-t,alpha:'discard'});
      try{enc.encode(frame,{keyFrame:i%(fps*2)===0})}finally{frame.close()}
      while(!fault&&enc.encodeQueueSize>6){check(signal);await sleep()}
      if(fault)throw fault;
    }
    async function finish(){
     if(!fault)await enc.flush();if(fault)throw fault;
     mux.finalize();
     return new Blob([target.buffer],{type:'video/mp4'});
    }
    return {add,finish,close(){if(enc.state!=='closed')enc.close()}};
 }
 async function render({film:f,library:lib,type='mp4',fps=f.fps,audio=true,signal,progress=()=>{},current,time=0}){
   const movie=type==='mp4',single=type==='png',d=SceneDraw.create(lib);
   const count=single?1:SceneKit.nframes(f,fps);
   const w=f.width+(movie?f.width%2:0),h=f.height+(movie?f.height%2:0);
   const c=lib.canvas(w,h),g=c.getContext('2d',{alpha:!movie,willReadFrequently:!movie||typeof VideoEncoder==='undefined'});g.imageSmoothingQuality='high';
   if(!movie&&count>=65535)throw Error('Сократите сцену или выберите MP4.');
   await lib.prepare(f,current);
   const track=audioInfo(f,lib,movie&&audio);
   let output,size=0,last=0;
   try{
    check(signal);
    output=movie?await writer(w,h,fps,count/fps,track,signal):single?null:type==='zip'?Sequence.zip():Sequence.apng(count,fps,f.loop);
    for(let i=0;i<count;i++){
      check(signal);
      const t=i/fps,steps=round(120*t)-round(120*(i-1)/fps);
      if(single&&current)d.draw(g,f,current,time,{reset:true,steps:0});
      else d.sample(g,f,t,{reset:i===0,steps:i?steps:0});
      if(movie)await output.add(c,i);
      else{
       const data=await png(c);
       if(single)return data;
       size+=data.size;
       if(size>1450000000)throw Error('Файл превысит 1,45 ГБ. Выберите MP4 или уменьшите частоту.');
       const bytes=new Uint8Array(await data.arrayBuffer());
       if(type==='zip')output.add('frame-'+String(i+1).padStart(5,'0')+'.png',bytes);
       else output.add(bytes);
      }
      if(performance.now()-last>58||i===count-1){last=performance.now();progress(i+1,count);await sleep()}
    }
    check(signal);return await output.finish();
   }finally{output?.close?.();d.reset();c.width=1;c.height=1}
 }
 function panel({panel:container,item,button,close,film,library,download,current,time,abort,toast}){
    const box=item('div','','sExport');container.append(box);
    const option=(title,id,list)=>{
      const label=item('label',title),select=item('select');select.id=id;
      for(const [val,text]of list)select.add(new Option(text,val));
      label.append(select);box.append(label);return select;
    };
    const format=option('Формат','sFormat',[['mp4','Видео MP4'],['zip','Серия PNG · ZIP'],['apng','Анимация APNG'],['png','Текущий кадр PNG']]);
    const rates=Array.from(new Set([film.fps,6,12,24,25,30,60]));
    const rate=option('Частота','sRate',rates.map(n=>[n,n+' к/с'+(n===film.fps?' · сцена':'')]));
    const mix=item('label','Со звуком'),include=item('input');include.type='checkbox';include.id='sIncludeAudio';
    const audible=!!(film.audio&&!film.audio.muted&&film.audio.volume>0);
    include.checked=audible;mix.append(include);
    const info=item('small'),meter=item('progress'),notice=item('small');
    notice.setAttribute('role','status');meter.hidden=true;
    const hasAlpha=film.keys.some(k=>k.content.bg.kind==='none');
    function refresh(){
      const single=format.value==='png',video=format.value==='mp4';
      rate.parentNode.hidden=single;mix.hidden=!video||!audible;
      const n=single?1:SceneKit.nframes(film,+rate.value);
      info.textContent=film.width+' × '+film.height+(single?'':' · '+n+' кадр. · '+(n/+rate.value).toFixed(2).replace('.',',')+' с')+
       (hasAlpha&&video?' · Прозрачные области станут чёрными. PNG сохраняет прозрачность.':'')+
       (video&&!audible?' · Без звука':'');
      notice.textContent=video&&typeof VideoEncoder==='undefined'?(root.PortableMovie?'При первом экспорте загрузится видеокодировщик (32 МБ). Видео собирается на этом устройстве.':'В этом браузере недоступен MP4. Для видео откройте редактор в Chrome.'):'';
      save.disabled=video&&typeof VideoEncoder==='undefined'&&!root.PortableMovie;
    }
    const save=button('Сохранить',async()=>{
     const stop=new AbortController();abort(()=>stop.abort());
     save.disabled=format.disabled=rate.disabled=include.disabled=true;
     meter.hidden=false;meter.value=0;notice.textContent='Подготовка…';
     const type=format.value;
     try{
       const result=await render({film,library,current,time,type,fps:+rate.value,audio:include.checked,signal:stop.signal,
        progress:(n,count)=>{meter.max=count;meter.value=n;notice.textContent='Кадр '+n+' из '+count}});
       check(stop.signal);
       download(result,{mp4:'.mp4',png:'.png',zip:'-frames.zip',apng:'-animation.png'}[type]);
       close();toast('Файл готов · '+(result.size/1e6).toFixed(2).replace('.',',')+' МБ');
     }catch(e){
       if(!stop.signal.aborted){notice.textContent=e.message||String(e);notice.style.color='#a5273e'}
     }finally{
       meter.hidden=true;save.disabled=format.disabled=rate.disabled=include.disabled=false;
       if(!stop.signal.aborted)abort(null);
     }
    },'act');
    save.id='sProduce';
    box.append(mix,info,meter,notice,save);
    if(typeof VideoEncoder==='undefined'&&!root.PortableMovie)format.value='zip';
    format.onchange=rate.onchange=refresh;refresh();
 }
 root.SceneEncode={render,panel,videoConfig,audioConfig};
})(globalThis);

;
const scenePacks=CovaMedia.catalog.scenes,bendDemo=CovaMedia.catalog.bend;
;
'use strict';
const studio=(()=>{
 const S=SceneKit,M=SceneMedia,D=SceneDraw,library=M.library(scenePacks,models,{skin:async m=>decodeSkin(await Assets.skin(models.indexOf(m)),m),exposure:Assets.expose,music:Assets.music,face:()=>FaceKit.ready()});
 const draw=D.create(library),preview=D.create(library),thumbs=D.create(library);
 const {min,max,ceil,floor,round,abs,cos,sin,PI,hypot,atan2}=Math,rad=PI/180;
 const stage=$('sCanvas'),ctx=stage.getContext('2d'),back=M.docCanvas(1280,720),frame=back.getContext('2d',{willReadFrequently:true});
 const dialog=$('sDialog'),panel=$('sContent'),music=$('sTrack');
 const ui={open:false,busy:false,film:S.blank(),content:S.stage(),sec:0,selected:'',bone:'trunk',view:[0,0,1280,720],playing:false,dots:true,recording:false};
 const active=()=>ui.content.layers.find(l=>l.id===ui.selected),key=()=>ui.film.keys[which];
 const item=(tag,txt='',cls='')=>{const el=document.createElement(tag);if(txt)el.textContent=txt;if(cls)el.className=cls;return el};
 const listen=(id,fn)=>$(id).onclick=()=>run(fn);
 const button=(name,fn,cls='')=>{const b=item('button',name,cls);b.onclick=()=>run(fn);return b};
 const press=(id,a)=>$(id).setAttribute('aria-pressed',String(!!a));
 const toggle=(id,a)=>$(id).hidden=!a;
 const seconds=t=>t.toFixed(2).replace('.',',');
 const stem=s=>s.trim().replace(/[^а-яёa-z0-9_. -]/gi,'').replace(/\s+/g,'-').slice(0,78)||'Cova-Mira';
 const fileName=()=>stem(ui.film.name);
 const now=()=>performance.now();
 let which=-1,clock=0,projectID='',focus=false,onion=false,modified=false,redraw=true,forceReset=false,dirtyTime=false;
 let first=0,prev=0,preselect='',savedAt=0,savedToken=0,busyCount=0,recording=null,cancelExport=null;
 let imageKind='',startScroll=0,openNo=0,animFrame=0,saveTimer=0,toastTimer=0,liveStamp='',seed=null;
 let past=[],future=[],startSlide=null,viewRevision=0,thumbToken=0;
 function alertText(msg){
   const el=$('sToast');el.textContent=msg;el.hidden=false;
   clearTimeout(toastTimer);toastTimer=setTimeout(()=>{el.hidden=true},4200);
 }
 async function run(fn){try{return await fn()}catch(e){console.error(e);if(dialog.open){const p=item('p',e.message);p.style.color='#9d3040';panel.prepend(p)}else alertText(e.message||'Не удалось выполнить действие')}}
 function modal(title,kind=''){
   $('sDialogTitle').textContent=title;dialog.dataset.kind=kind;panel.replaceChildren();
   if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
 }
 function close(){dialog.close()}
 function showSave(label){
   $('sSaved').textContent=ui.film.width+' × '+ui.film.height+' · '+ui.film.fps+' к/с'+(label?' · '+label:'');
 }
 function copyFilm(f){
   // Media are immutable data URLs. Keep a reference to each string rather
   // than repeatedly copying entire soundtracks into the undo history.
   return {...S.clone({...f,assets:null}),assets:{...f.assets}};
 }
 function safeFilm(){
   const f=copyFilm(ui.film);
   if(modified||!f.keys.length)f.draft=S.clone(ui.content);
   f.cursor=which;
   return f;
 }
 function download(blob,suffix){saveAs(URL.createObjectURL(blob),fileName()+suffix)}
 function archive(){
   if(ui.recording)recordStop();
   const f=safeFilm();if(f.draft&&f.keys[which]){f.keys[which].content=f.draft;delete f.draft}
   download(new Blob([JSON.stringify(f,null,2)],{type:'application/json'}),'.scene.json');
   alertText('Файл сцены сохранён. Открыть его можно в «Сценариях».');
 }
 async function save(){
   clearTimeout(saveTimer);
   if(!ui.open||!projectID||ui.recording||ui.busy)return;
   const stamp=++savedToken,id=projectID;
   if(id.startsWith('preset:')){
     showSave('Оригинал');
     try{localStorage.setItem('cova.last.scene',id)}catch{}
     return;
   }
   try{
     await SceneProjects.save(id,safeFilm());
     if(stamp===savedToken&&id===projectID)showSave('Сохранено');
     try{localStorage.setItem('cova.last.scene',id)}catch{}
   }catch(e){if(id===projectID)showSave('Скачайте проект для хранения')}
 }
 function persist(){
   clearTimeout(saveTimer);
   if(projectID.startsWith('preset:'))return showSave('Оригинал');
   showSave('Сохраняю…');saveTimer=setTimeout(save,290);
 }
 function snap(){return {film:copyFilm(ui.film),content:S.clone(ui.content),selected:ui.selected,bone:ui.bone,which,clock,modified}}
 function history(){
   $('sUndo').disabled=!past.length||ui.recording;
   $('sRedo').disabled=!future.length||ui.recording;
 }
 function push(state){
   if(!state||ui.recording)return;
   if(projectID.startsWith('preset:'))projectID=S.id();
   past.push(state);
   let budget=27000;
   for(let i=past.length-1;i>=0;i--){
     const s=past[i];budget-=s.weight??=s.film.keys.reduce((n,k)=>n+max(1,k.content.layers.length),1);
     if(budget<0&&i<past.length-2||past.length-i>55){past.splice(0,i+1);break}
   }
   future=[];history();
 }
 function repaint(reset=false){redraw=true;forceReset=forceReset||reset===true}
 function motion(){
   if(recording?.dub&&recording.t===null)beginDub();
   modified=true;repaint();values();status();input.hint();
 }
 function finish(before,keep){
  if(!keep){ui.content=before.content;modified=before.modified;repaint(true);values();status();return}
  if(!ui.recording){push(before);modified=true;persist()}
  repaint();values();status();
 }
 function begin(){return ui.recording?{content:S.clone(ui.content),modified}:snap()}
 function select(id,bone){
    if(ui.dub&&id!==ui.dub)return;
    ui.selected=id||'';ui.bone=bone||'trunk';
    if(active()?.type==='actor'&&!library.spec(active()).parts.some(b=>b.name===ui.bone))ui.bone='trunk';
    for(let el of $('sCast').children)el.setAttribute('aria-pressed',String(el.dataset.id===ui.selected));
    inspector();input.hint();repaint();
    if(layerView&&layerView.id!==ui.selected)layout();
 }
 function picked(){
   if(!active())ui.selected=ui.content.layers.find(l=>l.visible&&!l.locked)?.id||ui.content.layers[0]?.id||'';
   const a=active();if(a?.type!=='actor'||!library.spec(a).parts.some(b=>b.name===ui.bone))ui.bone='trunk';
 }
 function change(fn,flags={}){
   if(!ui.open||ui.busy)return;
   stopHere();const saved=begin();
   const value=fn(active());if(value===false)return;
   push(saved);if(!flags.global)modified=true;
   refresh(flags.keys,flags.reset);persist();
 }
 const input=SceneInput.bind({canvas:stage,draw,read:()=>ui,begin,finish,select,stopHere,repaint,motion});
 function thumbArea(f){
   return f.source&&focus&&f.width===720&&f.height===1280?library.pack(f.source).focus:[0,0,f.width,f.height];
 }
 // On a wide custom scene, let a narrow screen work on just one layer.
 // Only the viewing rect changes. The entire rendered frame and the
 // film camera are untouched. Freeze the rect for the duration of a drag.
 const presetView=f=>!!f.source&&f.width===720&&f.height===1280;
 let layerView=null;
 function closeup(f){
   const a=active();if(!a?.visible)return null;
   const [l,t,r,b]=input.rect(a),cam=ui.content.camera;
   const w=min(f.width,max(f.width*.16,(r-l)*cam.z*1.16));
   const h=min(f.height,max(f.height*.16,(b-t)*cam.z*1.16));
   const x=S.clamp(cam.x+(l+r)*cam.z*.5-w*.5,0,f.width-w);
   const y=S.clamp(cam.y+(t+b)*cam.z*.5-h*.5,0,f.height-h);
   return [x,y,w,h]
 }
 function layout(){
   if(!ui.open)return;
   const f=ui.film,canFrame=presetView(f);
   if(!focus||canFrame)layerView=null;
   else if(!active()?.visible){focus=false;layerView=null}
   else if(!layerView||layerView.id!==ui.selected)layerView={id:ui.selected,rect:closeup(f)};
   const size=layerView?.rect||thumbArea(f);
   ui.view=size;const [,,w,h]=size;
   const pad=$('sHolder').clientWidth||window.innerWidth-20;
   const v=innerWidth<890?.47:.58;
   const maxH=globalThis.tact?max(1,$('sHolder').clientHeight):max(innerWidth<680?240:302,min(815,innerHeight*v));
   const scale=min(pad/w,maxH/h),sw=max(1,round(w*scale)),sh=max(1,round(h*scale));
   const ratio=min(2.4,max(1,devicePixelRatio));
   stage.style.width=sw+'px';stage.style.height=sh+'px';
   const W=round(sw*ratio),H=round(sh*ratio);
   if(stage.width!==W||stage.height!==H){stage.width=W;stage.height=H}
   if(back.width!==f.width||back.height!==f.height){back.width=f.width;back.height=f.height}
   toggle('sView',canFrame||!!active()?.visible);
   const tip=focus?'Весь кадр':canFrame?'Крупнее':'Приблизить выбранный слой';
   $('sView').title=tip;$('sView').setAttribute('aria-label',tip);
   $('sView').querySelector('span').textContent=tip;press('sView',focus);
   viewRevision++;repaint();
 }
 function render(steps=0){
   if(!ui.open||ui.busy)return;
   const f=ui.film,[x,y,w,h]=ui.view;
   frame.setTransform(1,0,0,1,0,0);
   draw.draw(frame,f,ui.content,ui.sec,{steps,reset:forceReset});
   forceReset=false;
   ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,stage.width,stage.height);
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
   ctx.drawImage(back,x,y,w,h,0,0,stage.width,stage.height);
   ctx.save();const a=stage.width/w,b=stage.height/h;
   ctx.setTransform(a,0,0,b,-a*x,-b*y);
   if(onion&&which>0&&!ui.playing){ctx.save();ctx.globalAlpha=.22;preview.draw(ctx,f,f.keys[which-1].content,0,{overlay:true,still:true});ctx.restore()}
   input.overlay(ctx);ctx.restore();redraw=false;
 }
 function updateLayers(){
   const box=$('sCast'),pos=box.scrollLeft;
   const arr=ui.content.layers;
   $('sCount').textContent=String(arr.length);
   box.replaceChildren(...arr.slice().reverse().map((a,j)=>{
    const b=button('',()=>{stopHere();input.cancel();select(a.id);repaint()});
    b.dataset.id=a.id;b.setAttribute('aria-pressed',String(a.id===ui.selected));b.classList.toggle('ghosted',!a.visible);
    const x=a.type==='text'?item('span','T','sPic'):item('img');
    const m=a.type==='actor'?library.model(a.model):null;
    if(x.tagName==='IMG'){x.src=a.cel?library.slot(a.cel).data.thumb:m?icons[models.indexOf(m)]:ui.film.assets[a.asset];x.alt=''}
    const label=item('span',a.type==='text'?a.text.slice(0,28):a.title);
    label.append(item('small',!a.visible?'Скрыт':a.locked?'Закреплён':m?m.style:a.type==='text'?'Надпись':'Изображение'));
    b.title=a.title+' · слой '+(arr.length-j);b.append(x,label);return b;
   }));
   box.scrollLeft=pos;
   const el=box.querySelector('[aria-pressed=true]');
   if(el){const v=el.getBoundingClientRect(),r=box.getBoundingClientRect();
    if(v.left<r.left)box.scrollLeft-=r.left-v.left;else if(v.right>r.right)box.scrollLeft+=v.right-r.right;
    if(v.top<r.top)box.scrollTop-=r.top-v.top;else if(v.bottom>r.bottom)box.scrollTop+=v.bottom-r.bottom;}
 }
 function baseScale(a){
   if(a.type==='actor')return a.cel?1:ui.film.height*.68/library.spec(a).extent;
   return 1
 }
 function values(){
  const a=active(),d=ui.content.camera;
  const put=(id,value)=>{if(document.activeElement!==$(id)||$(id).type==='range')$(id).value=value};
  const range=(field,val,unit)=>{put(field,val);$(field+'V').textContent=val+unit};
  range('sZoom',round(d.z*100),'%');put('sPanX',round(d.x));put('sPanY',round(d.y));
  if(!a)return;
  put('sX',round(a.x));put('sY',round(a.y));
  range('sScale',round(a.scale/baseScale(a)*100),'%');range('sAngle',round(Pose.wrap(a.angle)/rad),'°');range('sOpacity',round(a.opacity*100),'%');
  if(a.type==='actor'){
   const b=library.spec(a).parts.find(t=>t.name===ui.bone);
   if(!b)return;
   const [lo,hi]=Pose.bounds(b);
   $('sJoint').min=round(lo/rad);$('sJoint').max=round(hi/rad);
   $('sBone').value=b.name;range('sJoint',round(a.pose.angles[b.name]/rad*2)/2,'°');
   toggle('sPins',!!a.pose.pins.length);
  }
 }
 function inspector(){
   const a=active(),f=ui.film;
   toggle('sDub',!!a&&a.visible&&!a.locked&&!!key()&&!ui.recording);
   $('sProps').hidden=!a;
   toggle('sOther',!!a&&a.type==='actor'&&!a.locked&&!ui.playing&&!!Pose.chain(library.spec(a),ui.bone));
   toggle('sCelOptions',!!a?.cel);toggle('sPins',false);
   if(a){
    $('sActive').textContent=a.title;
    $('sVisible').textContent=a.visible?'Виден':'Скрыт';
    press('sVisible',a.visible);press('sLocked',a.locked);press('sMirror',a.flip);
    $('sLayerFields').inert=!!a.locked;
    $('sAbove').disabled=ui.content.layers.at(-1)===a;$('sBelow').disabled=ui.content.layers[0]===a;
    toggle('sAngles',a.type==='actor');toggle('sActorTools',a.type==='actor');toggle('sTextOptions',a.type==='text');
    if(a.type==='actor'){
     $('sBone').replaceChildren(...library.spec(a).parts.map(b=>new Option(human(b.name),b.name)));
     $('sTag').checked=a.tags!==false;
    }else if(a.type==='text'){
     $('sCaption').value=a.text;$('sInk').value=a.color;$('sOutline').checked=a.stroke;
    }
   }
   const b=ui.content.bg;
   if(b.kind==='color')$('sColor').value=b.color;
   toggle('sRestoreBg',!!f.source);
   $('sRatio').value=f.width+'x'+f.height;
   const audio=f.audio;toggle('sSound',!!audio);toggle('sAudioOptions',!!audio);toggle('sNoAudio',!!audio);
   press('sSound',!!audio&&!audio.muted&&audio.volume>0);
   $('sTrackName').textContent=!audio?'Без звука':audio.asset?'Аудиофайл проекта':'Звук из ролика '+audio.source;
   if(audio){$('sDelay').value=audio.offset;$('sVolume').value=round(audio.volume*100);$('sVolumeV').textContent=$('sVolume').value+'%'}
   values();
 }
 function status(){
   const a=active();toggle('sDub',!!a&&a.visible&&!a.locked&&!!key()&&!ui.recording);
   $('sReplace').disabled=!key()||!modified||ui.recording;
   $('sReplace').classList.toggle('edited',modified);
   $('sNotice').textContent=ui.dub?'Записывается только выбранный слой.':ui.recording?'Идёт запись всех слоёв':modified&&key()?'«+ Кадр» добавит позу, «Обновить» заменит текущую.':'';
   $('sShot').textContent=key()?.label||(key()?'Кадр '+(which+1):'Новая сцена');
   toggle('sCancel',false);
 }
 function refresh(keys=false,reset=false){
   picked();if(document.activeElement!==$('sName'))$('sName').value=ui.film.name;
   updateLayers();inspector();history();status();input.hint();
   if(!presetView(ui.film)){
    toggle('sView',!!active()?.visible);
    if(layerView&&(!active()?.visible||active().id!==layerView.id))layout();
   }
   if(keys)timeline();else timebar();
   repaint(reset);
 }

 function thumb(canvas,k){
   const g=canvas.getContext('2d'),[x,y,w,h]=thumbArea(ui.film);
   const scale=min(canvas.width/w,canvas.height/h);
   g.save();g.fillStyle=ui.film.source?'#2b2b41':'#edf0fa';g.fillRect(0,0,canvas.width,canvas.height);
   g.translate((canvas.width-w*scale)/2-x*scale,(canvas.height-h*scale)/2-y*scale);
   g.scale(scale,scale);g.beginPath();g.rect(x,y,w,h);g.clip();
   thumbs.draw(g,ui.film,k.content,0,{reset:true});g.restore();
 }
 let thumbWatch=null,activeButton=null;
 function timeline(){
   if(thumbWatch)thumbWatch.disconnect();
   activeButton=null;
   const keys=ui.film.keys,track=$('sKeys'),token=++thumbToken;
   const pos=track.scrollLeft,queue=new Map();
   let scheduled=false;
   const batch=()=>{
     scheduled=false;
     if(token!==thumbToken||ui.busy||!ui.open)return;
     const stop=now()+8;
     for(const [pic,k]of queue){
       queue.delete(pic);
       if(pic.width===224)continue;
       pic.width=224;pic.height=126;thumb(pic,k);
       if(now()>=stop)break;
     }
     if(queue.size)defer();
   };
   const defer=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(batch)}};
   // Recycle off-screen thumbnails, including while the ruler is playing.
   thumbWatch=window.IntersectionObserver?new IntersectionObserver(events=>{
     if(token!==thumbToken||!ui.open)return;
     for(const {target:pic,isIntersecting} of events){
       if(isIntersecting)queue.set(pic,keys[+pic.dataset.index]);
       else{
         queue.delete(pic);
         if(pic.width!==16){pic.width=16;pic.height=9}
       }
     }
     if(queue.size)defer();
   },{root:track,rootMargin:'0px 420px'}):null;
   track.replaceChildren(...keys.map((k,j)=>{
     const b=button('',()=>go(j)),pic=M.docCanvas(16,9);
     const cap=item('span');cap.append(item('b',String(j+1).padStart(2,'0')),document.createTextNode(seconds(k.dt)+' с'));
     b.append(pic,item('i'),cap);b.title=(k.label||'Кадр '+(j+1))+' · '+k.content.layers.length+' сл.';
     b.setAttribute('aria-label','Кадр '+(j+1));b.setAttribute('aria-pressed','false');
     pic.dataset.index=j;b.classList.toggle('hasFace',k.content.layers.some(a=>a.pose?.face));
     if(thumbWatch)thumbWatch.observe(pic);else queue.set(pic,k);
     return b;
   }));
   track.scrollLeft=pos;
   toggle('sEmpty',!keys.length);toggle('sTiming',!!key());
   const buttonHere=track.children[which];if(buttonHere){
     const r=buttonHere.getBoundingClientRect(),box=track.getBoundingClientRect();
     if(r.left<box.left)track.scrollLeft-=box.left-r.left+6;
     else if(r.right>box.right)track.scrollLeft+=r.right-box.right+6;
   }
   timebar();
   if(queue.size)defer();
 }
 function timebar(){
   const f=ui.film,total=S.duration(f),list=f.keys;
   $('sRuler').max=total||.01;$('sRuler').value=clock;
   const brief=t=>t<60?seconds(t):floor(t/60)+':'+String(floor(t%60)).padStart(2,'0');
   $('sClock').textContent=brief(clock)+' / '+brief(total)+(total<60?' с':'');
   $('sPlay').disabled=!list.length||ui.recording;
   $('sPlay').firstElementChild.firstElementChild.setAttribute('d',ui.playing?'M6 5h4v14H6zm8 0h4v14h-4z':'M7 4v16l13-8z');
   $('sPlay').setAttribute('aria-label',ui.playing?'Пауза':'Пуск');
   $('sRuler').disabled=!list.length||ui.recording;
   $('sPrev').disabled=which<=0||ui.recording;$('sNext').disabled=which>=list.length-1||ui.recording;
   $('sLeft').disabled=which<=0;$('sRight').disabled=which>=list.length-1;
   $('sKey').disabled=ui.recording;
   $('sTiming').inert=ui.recording;
   for(const area of ['.sLibrary','.sSettings','#sCopy','#sRemove','#sChange','#sAbove','#sBelow','#sFree','#sLocked','#sVisible','#sAcross','#sName']){
     const el=document.querySelector('#studio '+area);if(el.inert!==!!ui.dub)el.inert=!!ui.dub;
   }
   press('sLoop',f.loop);press('sDots',ui.dots);press('sOnion',onion);
   $('sOnion').disabled=list.length<2;
   $('sRecord').setAttribute('aria-label',ui.recording?'Завершить запись':'Запись всех слоёв');
   press('sRecord',ui.recording);$('sRecord').querySelector('span').textContent=ui.recording?'Стоп':'Запись';
   toggle('sRec',ui.recording);
   $('sOrdinal').textContent='Поза '+(which+1)+' / '+list.length;
   const n=S.frameTime(f,clock),frames=S.nframes(f),sec=ui.sec;
   $('sPosition').textContent=(n+1)+' / '+frames;
   $('sBackOne').disabled=n<=0||!key();$('sForthOne').disabled=n>=frames-1||!key();
   $('sCut').disabled=!key()||list.length>=4096||sec<.01-1e-10||key().dt-sec<.01-1e-10;
   if(key()&&!ui.recording){
     if(document.activeElement!==$('sDuration'))$('sDuration').value=Number(key().dt.toFixed(4));
     $('sEase').value=key().ease;
   }
   const track=$('sKeys'),b=track.children[which];
   if(b!==activeButton){
     if(activeButton){
       activeButton.setAttribute('aria-pressed','false');activeButton.dataset.play='false';
       activeButton.children[1].style.width='0';
     }
     if(b){
       b.setAttribute('aria-pressed','true');b.dataset.play='true';
       const x=b.getBoundingClientRect(),r=track.getBoundingClientRect();
       if(x.right>r.right||x.left<r.left)track.scrollLeft+=x.left-r.left-min(165,(r.width-x.width)*.35);
     }
     activeButton=b;
   }
   if(b&&list[which])b.children[1].style.width=100*min(1,ui.sec/list[which].dt)+'%';
 }
 function replace(){
    if(!modified||!key())return false;
    key().content=S.clone(ui.content);modified=false;ui.sec=0;
    clock=S.start(ui.film,which);return true;
 }
 function changeFace(edit,scope='key',merge=false){
   if(!ui.open||ui.busy)return false;
   stopHere();input.cancel();
   const a=active();
   if(!a||a.type!=='actor'||a.locked||!a.visible)return false;
   const face=edit(a.pose.face);
   if(ui.recording){
     FaceKit.update(a.pose,face);motion();return true;
   }
   const f=ui.film;
   const out=FaceTime.stamp({film:f,time:clock,scope,id:a.id,apply:edit});
   if(!out&&JSON.stringify(face)===JSON.stringify(a.pose.face))return false;
   if(!merge)push(snap());
   if(out){
     f.keys=out.keys;which=out.which;clock=out.clock;
     const v=S.at(f,clock);
     if(!modified)ui.content=S.clone(v.content);
     else if(out.inserted&&key().content.offset!=null)ui.content.offset=key().content.offset;
     ui.sec=v.seconds;
   }
   FaceKit.update(active().pose,face);
   if(!out)modified=true;
   refresh(true);persist();
   return true;
 }
 function capture(){
   if(ui.recording)return;
   if(ui.film.keys.length>=4096)return alertText('Достигнут предел в 4096 ключей.');
   stopHere();input.cancel();push(snap());
   const k=key(),dt=k?.dt??.5,ease=k?.ease||'smooth';
   which=S.insert(ui.film,which,ui.content,dt,ease);
   clock=S.start(ui.film,which);modified=false;ui.sec=0;
   refresh(true);persist();
 }
 function stepOne(sign){
    if(!key()||ui.recording)return;
    const f=ui.film,n=S.frameTime(f,clock)+sign;
    if(n<0||n>=S.nframes(f))return;
    stopHere();input.cancel();
    if(replace())timeline();
    seek(n/f.fps,true);persist();
 }
 function cut(){
    if(!key()||ui.recording||$('sCut').disabled)return;
    stopHere();input.cancel();
    const copy=snap(),f=ui.film,i=S.split(f,clock,modified?ui.content:null);
    if(i<0)return;
    push(copy);which=i;ui.sec=0;clock=S.start(f,i);modified=false;
    ui.content=S.clone(key().content);refresh(true,true);persist();
    alertText('Поза разделена. Длительность сохранена.');
 }
 function changeKey(action){
    if(!key()||ui.recording)return;
    stopHere();input.cancel();push(snap());
    const list=ui.film.keys;
    replace();
    if(action==='remove'){
      list.splice(which,1);which=min(which,list.length-1);
    }else if(action==='time'||action==='ease'){
      const time=+$('sDuration').value;
      if(action==='time')key().dt=S.clamp(time||key().dt,.01,3600);
      if(key().ease!==$('sEase').value){key().ease=$('sEase').value;delete key().span}
      $('sDuration').value=Number(key().dt.toFixed(4));
    }else if(action==='left'||action==='right'){
      const dst=which+(action==='right'?1:-1);
      if(list[dst]){const [m]=list.splice(which,1);list.splice(dst,0,m);which=dst}
    }
    ui.sec=0;clock=S.start(ui.film,which);
    if(key())ui.content=S.clone(key().content);
    refresh(true,true);persist();
 }
 function go(i){
   if(ui.recording||!ui.film.keys[i])return;
   stopHere();input.cancel();const changed=replace();
   which=i;ui.content=S.clone(key().content);ui.sec=0;clock=S.start(ui.film,i);modified=false;
   refresh(changed,true);persist();
   const b=$('sKeys').children[i],host=$('sKeys');
   if(b){const t=b.getBoundingClientRect(),r=host.getBoundingClientRect();if(t.left<r.left||t.right>r.right)host.scrollLeft+=t.left-r.left-r.width/2+t.width/2}
 }
 function seek(t,reset=false){
    const f=ui.film,v=S.at(f,t);if(!v)return;
    const changed=which!==v.index;
    which=v.index;clock=t;ui.sec=v.seconds;
    // The live scrub position is an independent working copy. Dragging a
    // limb can never mutate a previous key by aliasing one of its objects.
    ui.content=ui.playing?v.content:S.clone(v.content);modified=false;
    if(changed||reset){picked();updateLayers();inspector();status();input.hint()}
    timebar();repaint(reset);
 }
 function stopHere(){
   if(!ui.playing)return;
   ui.playing=false;music.pause();ui.content=S.clone(ui.content);
   refresh();persist();
 }
 let song='',songUrl='';
 function sound(){
   const audio=ui.film.audio;
   if(!audio){music.pause();music.removeAttribute('src');song='';if(songUrl)URL.revokeObjectURL(songUrl);songUrl='';return}
   const id=audio.asset?ui.film.assets[audio.asset]:audio.source;
   if(id!==song){
    music.pause();if(songUrl)URL.revokeObjectURL(songUrl);songUrl='';
    if(audio.asset)music.src=ui.film.assets[audio.asset];
    else{
     const s=library.pack(audio.source).sound;
     songUrl=URL.createObjectURL(new Blob([M.b64(s.bytes)],{type:s.mime}));music.src=songUrl;
    }
    song=id;music.load();
   }
   music.volume=audio.volume;music.muted=audio.muted;
 }
 let playDenied=false,soundRun=null;
 function noAudio(run){
   if(run!==soundRun||playDenied||!ui.playing&&!ui.dub)return;
   playDenied=true;music.pause();
   alertText('Не удалось воспроизвести звук. Просмотр продолжится без него.');
 }
 // Cue once on play, seek or loop. Repeated HTMLMediaElement seeks
 // flush the output queue, especially at low video frame rates.
 function cueSound(sec){
   soundRun=null;
   const a=ui.film.audio;
   if(!a||playDenied){music.pause();return}
   const pos=sec-a.offset;
   if(pos<0||pos>=music.duration){music.pause();return}
   const run=soundRun={head:pos,at:now(),finished:false};
   if(music.ended||abs(music.currentTime-pos)>.001)music.currentTime=pos;
   music.play().catch(()=>noAudio(run));
 }
 // While the sound is playing, step video from the actual media clock.
 // The wall clock takes over before/after the track, or on device failure.
 function mediaTime(t,wall){
    const a=ui.film.audio;
    if(!a||playDenied)return wall;
    if(!soundRun&&wall>=a.offset)cueSound(wall);
    const run=soundRun;
    if(!run||run.finished)return wall;
    if(music.ended){
      run.finished=true;
      return max(wall,music.currentTime+a.offset);
    }
    if(music.currentTime>run.head+.000001){run.head=music.currentTime;run.at=t}
    if(music.error||t-run.at>1800){noAudio(run);return wall}
    return max(0,run.head+a.offset);
 }
 function play(){
   if(ui.recording||!ui.film.keys.length)return;
   if(ui.playing){stopHere();return}
   input.cancel();if(replace())timeline();
   const d=S.duration(ui.film);
   if(clock>=d-.01||which===ui.film.keys.length-1&&clock<=S.start(ui.film,which)+.001)clock=0;
   if(layerView){focus=false;layout()}
   ui.playing=true;first=now()-clock*1000;prev=-1;playDenied=false;sound();
   cueSound(clock);seek(clock,true);input.hint();
 }
 function dubStart(){
   if(ui.recording||!active()||!key())return;
   stopHere();input.cancel();
   const backup=snap(),f=ui.film,a=active();
   if(S.nframes(f)>4096)return alertText('Для дубля выберите сцену до 4096 кадров.');
   if(f.keys.some(k=>k.content.layers.length>=100&&!k.content.layers.some(l=>l.id===a.id)))return alertText('Кадр уже содержит 100 слоёв.');
   replace();
   const beginning=f.keys[0].content.layers.find(l=>l.id===a.id&&l.type===a.type&&l.visible&&!l.locked)||a;
   recording={dub:a.id,t:null,backup,fps:f.fps,frames:S.nframes(f),last:-1,take:[],start:S.clone(beginning),shown:S.clone(beginning)};
   ui.recording=true;ui.dub=a.id;
   const v=S.at(f,0);
   ui.content=S.composite(S.clone(v.content),S.clone(beginning));which=clock=ui.sec=0;
   $('sRec').textContent='● Двигайте слой, чтобы начать';
   playDenied=false;sound();refresh(true,true);
   const r=stage.getBoundingClientRect();
   if(r.top<0||r.bottom>innerHeight)stage.scrollIntoView({block:'center'});
 }
 function beginDub(){
   const r=recording;r.t=now();r.last=-1;
   cueSound(0);
 }
 function dubStep(t,r){
    if(r.t===null)return;
    const pos=mediaTime(t,max(0,(t-r.t)/1000));
    if(ui.film.audio)r.t=t-1000*pos;
    const index=max(0,floor(pos*r.fps));
    if(index<=r.last)return;
    const a=active(),q=input.recordingFrame().layers.find(l=>l.id===r.dub);
    if(!a||!q){recordStop();return}
    const n=min(index,r.frames-1);
    while(r.take.length<n)r.take.push(r.take.at(-1)||r.start);
    r.sample=S.layerSample(q,r.shown,r.sample);
    if(r.take.length===n)r.take.push(r.sample);
    if(index>=r.frames){recordStop();return}
    clock=n/r.fps;const v=S.at(ui.film,clock);
    const played=S.clone(S.layerPass(v.content,r.sample));
    r.shown=S.clone(played);
    ui.content=S.composite(v.content,played);
    const change=which!==v.index;
    which=v.index;ui.sec=v.seconds;r.last=index;
    if(change){picked();updateLayers();inspector();status()}
    $('sRec').textContent='● '+a.title+' · '+seconds(clock)+' с';
    timebar();repaint(change&&key()?.ease==='hold');
 }
 function endDub(r){
   const a=input.recordingFrame().layers.find(l=>l.id===r.dub);
   if(r.t!==null&&a&&r.take.length<r.frames)r.take.push(S.layerSample(a,r.shown,r.sample));
   input.cancel();music.pause();recording=null;ui.recording=false;ui.dub='';
   if(!r.take.length){
      const b=r.backup;
      ui.film=b.film;ui.content=b.content;ui.bone=b.bone;which=b.which;
      clock=b.clock;modified=b.modified;ui.sec=max(0,clock-S.start(ui.film,which));
   }else{
      const keys=S.overdub(ui.film,r.take);
      push(r.backup);ui.film.keys=keys;
      which=clock=ui.sec=0;modified=false;
      ui.content=S.clone(keys[0].content);
      alertText('Дубль записан. Нажмите ▶ для просмотра. Отмена вернёт исходные движения.');
   }
   refresh(true,true);persist();
 }
 function recordStart(){
   if(ui.recording){recordStop();return}
   stopHere();input.cancel();
   if(ui.film.keys.length>=4095)return alertText('На шкале нет места для нового дубля.');
   const backup=snap();
   const fps=min(24,max(6,ui.film.fps)),start=which+1;
   recording={backup,fps,start,t:now(),last:-1,prev:'',keys:[]};
   ui.recording=true;recordStep(now());history();timebar();input.hint();status();
 }
 function recordStep(t){
   const rec=recording;if(!rec)return;
   if(rec.dub)return dubStep(t,rec);
   const frame=max(0,floor((t-rec.t)/1000*rec.fps));
   if(frame<=rec.last)return;
   const content=input.recordingFrame(),stamp=JSON.stringify(content),k=rec.keys.at(-1);
   if(k)k.dt+=(frame-rec.last-1)/rec.fps;
   if(k&&stamp===rec.prev)k.dt+=1/rec.fps;
   else rec.keys.push(S.snapshot(content,1/rec.fps,'hold','Запись'));
   rec.last=frame;rec.prev=stamp;
   $('sRec').textContent='● '+seconds((frame+1)/rec.fps)+' с · '+rec.keys.length;
   if(frame>=rec.fps*120||rec.keys.length+ui.film.keys.length>=4095)recordStop();
 }
 function recordStop(){
   if(!ui.recording)return;
   const rec=recording;if(rec.dub)return endDub(rec);
   ui.recording=false;recording=null;
   const current=input.recordingFrame();
   if(rec.prev!==JSON.stringify(current))rec.keys.push(S.snapshot(current,1/rec.fps,'hold','Запись'));
   push(rec.backup);
   ui.film.keys.splice(rec.start,0,...rec.keys);
   modified=false;
   which=rec.start+rec.keys.length-1;clock=S.start(ui.film,which);ui.sec=0;
   refresh(true);persist();alertText('Записано ключевых кадров · '+rec.keys.length);
 }
 let lastT=0,accum=0;
 function tick(t){
   if(!ui.open)return;
   animFrame=requestAnimationFrame(tick);
   if(ui.busy){lastT=t;return}
   const dt=min(.07,max(0,(t-(lastT||t))/1000));lastT=t;
   accum+=dt*120;
   const steps=min(9,floor(accum));accum-=steps;
   if(ui.playing){
      let time=mediaTime(t,max(0,(t-first)*.001)),total=S.duration(ui.film);
      if(ui.film.audio)first=t-1000*time;
      const track=ui.film.audio?.source;
      const end=track?max(total,S.nativeSoundEnd(ui.film,library.pack(track),total)):total;
      if(time>=end){
        if(ui.film.loop){time%=end;first=t-time*1000;prev=-1;cueSound(time)}
        else{seek(total,false);stopHere();repaint();time=total}
      }
      const index=min(S.nframes(ui.film)-1,floor(time*ui.film.fps+1e-6));
      if(ui.playing&&index!==prev){const prevIndex=which;seek(index/ui.film.fps);prev=index;if(which!==prevIndex)forceReset=key()?.ease==='hold'}
   }
   if(ui.recording)recordStep(t);
   const moving=steps&&ui.content.layers.some(a=>a.type==='actor'&&a.visible&&draw.actor(a).graph&&!draw.actor(a).graph.sleeping);
   if(redraw||moving)render(steps);
 }
 async function restore(s){
   stopHere();input.cancel();ui.busy=true;
   try{
     await library.prepare(s.film,s.content);
     ui.film=s.film;ui.content=s.content;ui.selected=s.selected;ui.bone=s.bone;
     which=s.which;clock=s.clock;modified=s.modified;ui.sec=max(0,clock-S.start(ui.film,which));
     draw.reset();thumbs.reset();preview.reset();sound();layout();
     refresh(true,true);
   }finally{ui.busy=false;persist()}
 }
 async function undo(backwards){
   if(ui.recording)return;
   const a=backwards?past:future,b=backwards?future:past;if(!a.length)return;
   b.push(snap());await restore(a.pop());
 }

 async function launch(raw,id='',opts={}){
   const f=S.read(raw,library),draft=f.draft;
   const index=f.keys.length?S.clamp(f.cursor??0,0,f.keys.length-1):-1;
   delete f.cursor;delete f.draft;
   const view=draft||S.clone(f.keys[index]?.content||S.stage());
   if(ui.open){stopHere();input.cancel();if(ui.recording)recordStop();await save()}
   else{
    direct.cancel();
    if(mode==='rig')setMode('pose');
    editor.stopHere();editor.keep();startScroll=scrollY;
   }
   const token=++openNo;ui.open=true;ui.busy=true;
   close();$('studio').hidden=false;document.body.dataset.room='cast';
   window.scrollTo(0,0);
   toggle('sLoading',true);
   $('sLoading').textContent='Подготовка сцены…';
   try{
     await library.prepare(f,view,(i,n)=>{$('sLoading').textContent='Подготовка слоёв · '+i+' / '+n},true);
     if(token!==openNo)return;
     ui.film=f;ui.content=view;which=index;clock=S.start(f,index);ui.sec=0;
     ui.selected=opts.selected||view.layers[0]?.id||'';ui.bone='trunk';
     ui.dots=opts.dots??!f.source;
     modified=!!draft&&which>=0;
     past=[];future=[];projectID=id||S.id();onion=false;focus=presetView(f);layerView=null;
     draw.reset();preview.reset();thumbs.reset();sound();
     $('sName').value=f.name;
     ui.busy=false;toggle('sLoading',false);
     layout();refresh(true,true);render();
     if(animFrame)cancelAnimationFrame(animFrame);
     lastT=accum=0;animFrame=requestAnimationFrame(tick);
     $('studio').dataset.loaded=f.source||'project';
     showSave('Локально');persist();
   }catch(e){
     ui.busy=false;toggle('sLoading',false);
     if(!projectID)exit();throw e;
   }
 }
 function exit(){
   if(!ui.open)return;input.cancel();stopHere();recordStop();save();music.pause();
   openNo++;ui.open=false;ui.busy=false;
   if(animFrame)cancelAnimationFrame(animFrame);animFrame=0;
   $('studio').hidden=true;delete $('studio').dataset.loaded;
   delete document.body.dataset.room;toggle('scReturn',!!projectID);
   studioStage.size();dirty++;window.scrollTo(0,startScroll);
 }
 function fromSolo(withKeys=false){
    if(mode==='rig')setMode('pose');
    const m=puppet.spec;
    const film=S.blank(1280,720,m.title+' · сцена');
    const temp=S.stage();
    const pos=editor.pose;
    const layer=S.actor(m,342+(pos.x-box.x)*.72,500+(pos.y-box.y)*.72,box.scale*.92);
    const [l,t,r,b]=m.visual.sourceBounds;
    layer.x=333-(.5*(r+l)-m.points.pelvis[0])*layer.scale;
    layer.y=360-(.5*(b+t)-m.points.pelvis[1])*layer.scale;
    const x0=layer.x,y0=layer.y;
    const arrange=p=>{
      layer.pose=Pose.copy(p);layer.pose.x=layer.pose.y=0;
      layer.x=x0+(p.x-box.x)*.85;layer.y=y0+(p.y-box.y)*.85;
    };
    temp.layers=[layer];
    const single=editor.json();
    if(withKeys&&single.keys?.length){
     for(const k of single.keys){arrange(k.pose);S.insert(film,film.keys.length-1,temp,k.dt,k.ease);if(k.span)film.keys.at(-1).span=k.span.slice()}
     film.loop=single.loop;
    }else {arrange(pos);film.draft=temp}
    return film;
 }
 function choosePerson(target='new'){
   modal(target==='swap'?'Заменить образ':'Добавить персонажа','actor');
   const row=item('div','','sDialogActions'),list=item('div','','sPeople');
   const query=item('input');query.placeholder='Поиск по имени или одежде';query.type='search';query.setAttribute('aria-label',query.placeholder);
   let sheets=false;
   const title='Из роликов · '+scenePacks.reduce((n,p)=>n+p.list.reduce((v,t)=>v+t.cast.length,0),0);
   const switcher=button(title,()=>{
     sheets=!sheets;switcher.textContent=sheets?'Все образы · '+models.length:title;
     switcher.setAttribute('aria-pressed',String(sheets));query.value='';fill();
   });
   row.append(query,switcher);
   const carry=!ui.open&&!!editor.json().keys?.length;
   const all=item('input');all.type='checkbox';all.checked=carry;
   if(carry||ui.open&&ui.film.keys.length>1){
     const label=item('label');label.append(all,document.createTextNode(carry?' Перенести анимацию позы':' Во всех кадрах'));row.append(label);
   }
   panel.append(row,list);
   const fill=()=>{
     const result=[];
     if(sheets)for(const p of scenePacks)for(const k of p.list)for(const a of k.cast){
       const ref=p.id+'@'+k.start+'/'+a.id;
       const title=a.title+' '+k.title+' '+p.title+' '+p.id;
       if(query.value&&!title.toLowerCase().includes(query.value.trim().toLowerCase()))continue;
       const b=button('',async()=>{
         close();
         if(!ui.open)await launch(fromSolo(!!carry&&all.checked));
         await Promise.all([library.ensure(ref),library.skin(a.model)]);stopHere();
         const spec=library.spec({cel:ref}),opts={title:a.title,cel:ref,tags:false};
         change(old=>{
           if(target==='swap'&&old){
             const set=t=>{
               if(!t||t.type!=='actor')return;
               const before=library.spec(t);
               const height=s=>s.visual.sourceBounds[3]-s.visual.sourceBounds[1];
               t.scale=S.clamp(t.scale*height(before)/height(spec),.003,80);
               Object.assign(t,opts,{model:a.model,pose:S.zero(spec)});
             };
             set(old);
             if(all.checked)for(const key of ui.film.keys)set(key.content.layers.find(t=>t.id===old.id));
             ui.bone='trunk';
           }else addActor(spec,all.checked,opts);
         },{keys:all.checked,reset:true});
       });
       const img=item('img'),label=item('span',a.title);img.src=a.thumb;img.alt='';
       label.append(item('small',k.title+' · '+p.id));b.append(img,label);b.title=title;b.dataset.cel=ref;result.push(b);
     }
     if(!sheets)models.forEach((m,i)=>{
       if(query.value&&!m.label.toLowerCase().includes(query.value.trim().toLowerCase()))return;
       const b=button('',async()=>{
         close();
         if(!ui.open)await launch(fromSolo(!!carry&&all.checked));
         await library.skin(m.id);stopHere();
         change(a=>{
           if(target==='swap'&&a){substitute(a,m,all.checked)}
           else addActor(m,all.checked);
         },{keys:all.checked,reset:true});
       });b.dataset.model=m.id;
       const pic=item('img'),name=item('span',m.title);
       pic.src=icons[i];pic.alt='';name.append(item('small',m.style));b.append(pic,name);
       result.push(b);
     });
     list.replaceChildren(...(result.length?result:[item('p','Нет совпадений')]));
   };
   query.oninput=fill;fill();
 }
 function localCenter(u=.5,v=.5){
   const [x,y,w,h]=ui.view,c=ui.content.camera;
   return [(x+w*u-c.x)/c.z,(y+h*v-c.y)/c.z];
 }
 function place(t,all=false){
    if(ui.content.layers.length>=100||all&&ui.film.keys.some(k=>k.content.layers.length>=100))throw Error('В одном кадре помещается до 100 слоёв.');
    ui.content.layers.push(t);ui.selected=t.id;ui.bone='trunk';
    if(all)for(const k of ui.film.keys)if(!k.content.layers.some(l=>l.id===t.id))k.content.layers.push(S.clone(t));
 }
 function addActor(m,all=false,opts={}){
    const f=ui.film,c=ui.content,others=c.layers.filter(a=>a.type==='actor'&&a.visible);
    const [l,t,r,b]=m.visual.sourceBounds,scale=min(ui.view[3]*.744/(b-t),ui.view[2]*.41/(r-l))/c.camera.z;
    const slots=others.length?[.73,.26,.49,.85,.15,.60,.39]:[.5];
    const near=k=>others.reduce((v,l)=>min(v,abs(localCenter(k)[0]-l.x)),Infinity);
    const u=slots.sort((a,b)=>near(b)-near(a))[0];
    const [x,y]=localCenter(u,others.length>2?.415:.504),[px,py]=m.points.pelvis;
    const z=S.actor(m,x+(px-(l+r)/2)*scale,y+(py-(t+b)/2)*scale,scale,opts);
    if(others.some(a=>a.title===z.title))z.title=z.title+' '+(others.filter(a=>a.model===z.model||a.title.startsWith(z.title)).length+1);
    place(z,all);
 }
 function substitute(a,m,all=false){
    const swap=t=>{
      if(!t||t.type!=='actor')return;
      const ref=library.spec(t),base=library.model(t.model),native=t.cel&&library.slot(t.cel).data.stock;
      const old=native?base:ref;
      let factor=1;
      if(native)factor=ref.parts[0].length/base.parts[0].length;
      else if(t.cel){
        const h=r=>r.visual.sourceBounds[3]-r.visual.sourceBounds[1];
        factor=.55*ref.parts[1].length/base.parts[1].length+.45*h(ref)*.95/h(base);
      }
      t.scale=S.clamp(t.scale*factor*base.extent/m.extent,.003,80);
      const pose=S.zero(m);
      if((!t.cel||native)&&t.model===m.id)Object.assign(pose,t.pose);
      else{
       const q=Object.fromEntries(old.parts.map(b=>[b.name,b])),delta={};
       for(const b of m.parts){
        const o=q[b.name];if(!o)continue;
        const angle=b=>atan2(b.vector[1],b.vector[0]),diff=Pose.wrap(angle(o)-angle(b));
        const phi=b.name==='pelvis'?0:Pose.wrap(diff-(delta[b.parent]||0));
        delta[b.name]=b.name==='pelvis'?delta[b.parent]:diff;
        Pose.set(pose,b,phi+(t.pose.angles[b.name]||0));
       }
      }
      if(t.model===m.id&&t.pose.face)pose.face=S.clone(t.pose.face);
      Object.assign(t,{model:m.id,title:m.title,pose});delete t.cel;delete t.tags;
    };
    swap(a);
    if(all)for(const k of ui.film.keys)swap(k.content.layers.find(t=>t.id===a.id));
    ui.bone='trunk';
 }
 async function chooser(){
   if(ui.open){stopHere();recordStop();input.cancel();await save()}
   modal('Сценарии и проекты','scenes');
   const ops=item('div','','sDialogActions');
   ops.append(button('+ Новая сцена',()=>launch(S.blank()),'act'),button('Открыть файл',()=>$('sOpenFile').click()));
   if(!ui.open)ops.append(button('Из текущей позы',()=>launch(fromSolo(true))));
   else ops.append(button('Сохранить копию',()=>{
     const f=safeFilm();f.name=f.name.slice(0,112)+' · копия';return launch(f);
   }));
   const grid=item('div','','sScenes');
   const mime=button('',async()=>{
     await launch(bendDemo.mimic.project,'preset:mimic',{dots:false});
     if(ui.open&&globalThis.tact)tact.open(tact.phone.matches?'':'face')
   });
   mime.dataset.demo='mimic';
   const pic=item('img'),text=item('span','За чаем');
   pic.src='data:image/jpeg;base64,'+bendDemo.mimic.thumb;pic.alt='';
   text.append(item('small','Мимика · 6 с · Мира и Вика'));
   mime.append(pic,text);grid.append(mime);
   for(const p of scenePacks){
     const b=button('',()=>launch(S.source(p),'preset:'+p.id));b.dataset.preset=p.id;
     const face=item('img'),label=item('span',p.title);
     face.src='data:image/jpeg;base64,'+p.poster;face.alt='';
     const cast=new Set(p.list.flatMap(k=>k.cast.map(a=>a.id))).size;
     label.append(item('small','№ '+p.id+' · '+seconds(p.total/p.fps)+' с · '+cast+' '+(cast===1?'персонаж':cast<5?'персонажа':'персонажей')));
     b.append(face,label);b.title=p.subtitle;grid.append(b);
   }
   const test=button('',()=>launch(bendDemo.project,'preset:bends'));
   test.dataset.demo='bends';
   const photo=item('img'),caption=item('span','Проверка сгибов');
   photo.src='data:image/jpeg;base64,'+bendDemo.thumb;photo.alt='';
   caption.append(item('small','Пример · 6 с · 3 персонажа'));
   test.append(photo,caption);grid.append(test);
   const saved=item('div','','sProjects');
   panel.append(ops,item('h3','Сцены и примеры'),grid,item('h3','Мои сцены'),saved);
   const items=await SceneProjects.list();if(!items.length)saved.append(item('p','Здесь появятся локальные черновики. Для переноса скачайте проект.'));
   for(let t of items){
     const b=button('',async()=>{const f=await SceneProjects.load(t.id);await launch(f,t.id)});
     const label=item('span',t.title);
     label.append(item('small',new Date(t.when).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+' · '+t.n+' кадр.'));
     const card=item('div','','sDraft');b.append(label);card.append(b);saved.append(card);
     if(!ui.open||t.id!==projectID){
       const remove=button('×',async()=>{
         if(!window.confirm('Удалить черновик «'+t.title+'» из этого браузера? Скачанные проекты останутся на диске.'))return;
         await SceneProjects.remove(t.id);
         try{if(localStorage.getItem('cova.last.scene')===t.id)localStorage.removeItem('cova.last.scene')}catch{}
         if(t.id===projectID||t.id===$('scReturn').dataset.id){
           if(t.id===projectID)projectID='';
           if(t.id===$('scReturn').dataset.id)delete $('scReturn').dataset.id;
           toggle('scReturn',!!(projectID||$('scReturn').dataset.id));
         }
         card.remove();if(!saved.children.length)saved.append(item('p','Черновиков пока нет.'));
       });
       remove.title='Удалить черновик';remove.setAttribute('aria-label','Удалить черновик «'+t.title+'»');card.append(remove);
     }
   }
 }
 function readFile(file){
  return new Promise((ok,bad)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>bad(Error('Не удалось прочитать файл'));r.readAsDataURL(file)});
 }
 async function openFile(file){
   if(!file)return;
   if(file.size>180*1024*1024)throw Error('Проект больше 180 МБ');
   const project=JSON.parse(await file.text());
   if(project.format==='cova-animation-v1'){
     const m=library.model(project.id);if(!m)throw Error('Нет такого персонажа');
     const clip=Pose.read(project,m),p=S.blank(920,650,m.title+' · анимация'),c=S.stage(),a=S.actor(m,0,0,fitStage(m).scale);
     p.loop=clip.loop;c.layers.push(a);
     for(let k of clip.keys){a.x=k.pose.x;a.y=k.pose.y;a.pose={...k.pose,x:0,y:0};S.insert(p,p.keys.length-1,c,k.dt,k.ease)}
     return launch(p);
   }
   await launch(project);
 }
 async function addPicture(file){
   if(!file)return;
   if(file.size>32*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Выберите PNG, JPEG или WebP до 32 МБ');
   const k=S.id(),s=await readFile(file),im=await library.picture(k,{[k]:s});
   change(()=>{
     ui.film.assets[k]=s;
     if(imageKind==='set')ui.content.bg={kind:'image',asset:k};
     else{
       const [x,y]=localCenter(),scale=min(ui.view[2]*.42/im.width,ui.view[3]*.5/im.height)/ui.content.camera.z;
       place(S.layer('image',file.name.slice(0,78),x,y,{asset:k,scale}));
     }
   });
 }
 async function addMusic(file){
    if(!file)return;
    if(file.size>48*1024*1024)throw Error('Выберите звук до 48 МБ');
    const s=await readFile(file),k=S.id();
    if(!/^data:audio\/(x-m4a|wav|mpeg|mp4|aac|ogg|webm|x-wav);/.test(s))throw Error('Поддерживаются аудиофайлы WAV, MP3, M4A, WebM и Ogg');
    const test=new Audio();test.preload='metadata';test.src=s;
    await new Promise((ok,bad)=>{test.onloadedmetadata=ok;test.onerror=()=>bad(Error('Браузер не воспроизводит этот формат звука'))});
    change(()=>{ui.film.assets[k]=s;ui.film.audio={asset:k,volume:1,offset:0,muted:false};sound()},{global:true})
 }
 function across(a){
    if(!a||!ui.film.keys.length)return false;
    if(ui.film.keys.some(k=>k.content.layers.length>=100&&!k.content.layers.some(l=>l.id===a.id)))throw Error("Кадр уже содержит 100 слоёв.");
    const ref=key()?.content.layers.find(q=>q.id===a.id)||a;
    const dx=a.x-ref.x,dy=a.y-ref.y,scale=a.scale/ref.scale,rot=a.angle-ref.angle,mirror=a.flip!==ref.flip;
    for(const k of ui.film.keys){
      const z=k.content.layers.find(l=>l.id===a.id);
      if(!z){k.content.layers.push(S.clone(a));continue}
      z.x+=dx;z.y+=dy;z.scale=S.clamp(z.scale*scale,.003,80);z.angle+=rot;
      if(mirror)z.flip=!z.flip;
      z.visible=a.visible;z.opacity=a.opacity;
      if(z.cel)z.tags=a.tags;
      if(a.type==='text')Object.assign(z,{text:a.text,color:a.color,stroke:a.stroke});
    }
    alertText('Положение слоя обновлено во всех кадрах');
 }
 function resizeFilm(){
   const [w,h]=$('sRatio').value.split('x').map(Number),f=ui.film;if(!w||!h)return;
   change(()=>{
     const sc=min(w/f.width,h/f.height);
     for(const d of [ui.content,...f.keys.map(k=>k.content)]){
      const c=d.camera;
      c.x=c.x*sc+(w-f.width*sc)*.5;c.y=c.y*sc+(h-f.height*sc)*.5;c.z*=sc;
     }
     f.width=w;f.height=h;focus=false;layout();
   },{keys:true,global:true});
 }

 function slide(id,update,global=false){
   const el=$(id);
   el.addEventListener('input',()=>{
     if(ui.busy)return;stopHere();if(!startSlide)startSlide=begin();
     update(el.value,active());
     if(global){repaint();values()}else motion();
   });
   const commit=()=>{
     if(!startSlide)return;
     push(startSlide);startSlide=null;persist();refresh(false);
   };
   el.addEventListener('change',commit);el.addEventListener('blur',commit);
 }
 function fileAction(btn,field,fn){
   listen(btn,()=>$(field).click());
   $(field).onchange=e=>{const f=e.target.files[0];e.target.value='';run(()=>fn(f))};
 }
 function panelOpen(){
   if(!ui.open||ui.busy)return;
   recordStop();stopHere();
   const f=safeFilm();
   if(f.draft){
    if(f.keys[which])f.keys[which].content=f.draft;
    else f.keys=[S.snapshot(f.draft,1,'hold')];
    delete f.draft;
   }
   modal('Экспорт сцены','export');
   SceneEncode.panel({panel,item,button,close,film:f,library,draw,download,current:ui.content,time:ui.sec,
     abort:fn=>cancelExport=fn,toast:alertText});
 }
 function attach(){
   listen('sBack',exit);listen('scAdd',()=>choosePerson());
   listen('scPresets',chooser);listen('sBrowse',chooser);
   listen('scReturn',async()=>{
     const id=projectID||$('scReturn').dataset.id;
     if(id.startsWith('preset:')){
       if(id==='preset:mimic')return launch(bendDemo.mimic.project,id,{dots:false});
       if(id==='preset:bends')return launch(bendDemo.project,id);
       const p=library.pack(id.slice(7));if(p)return launch(S.source(p),id);
     }
     await launch(await SceneProjects.load(id),id);
   });
   listen('sClose',close);
   dialog.addEventListener('click',e=>{if(e.target===dialog){
      const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
   }});
   dialog.addEventListener('close',()=>{cancelExport?.();cancelExport=null});
   listen('sSave',archive);listen('sExport',panelOpen);
   listen('sAdd',()=>choosePerson());listen('sChange',()=>choosePerson('swap'));
   listen('sUndo',()=>undo(true));listen('sRedo',()=>undo(false));listen('sCancel',input.cancel);
   listen('sRecord',recordStart);listen('sDub',dubStart);listen('sPlay',play);listen('sKey',capture);
   listen('sBackOne',()=>stepOne(-1));listen('sForthOne',()=>stepOne(1));listen('sCut',cut);
   listen('sPrev',()=>go(which-1));listen('sNext',()=>go(which+1));
   for(const [id,k]of [['sReplace','replace'],['sDelete','remove'],['sLeft','left'],['sRight','right']])listen(id,()=>changeKey(k));
   $('sDuration').onchange=()=>changeKey('time');
   $('sEase').onchange=()=>changeKey('ease');
   $('sRuler').oninput=e=>{
     stopHere();const t=+e.target.value;
     if(replace())timeline();
     const f=ui.film;
     seek(S.clamp(round(t*f.fps),0,S.nframes(f)-1)/f.fps,true);
   };
   $('sRuler').onchange=persist;
   listen('sLoop',()=>change(()=>{ui.film.loop=!ui.film.loop},{global:true}));
   listen('sOnion',()=>{onion=!onion;press('sOnion',onion);repaint()});
   listen('sView',()=>{if(!presetView(ui.film))stopHere();focus=!focus;layout();if(presetView(ui.film))timeline()});
   listen('sDots',()=>{ui.dots=!ui.dots;press('sDots',ui.dots);repaint()});
   listen('sOther',()=>change(a=>{if(a?.type==='actor')Pose.reverse(draw.actor(a).rig,a.pose,ui.bone)}));
   listen('sPropsJump',()=>$(active()?'sProps':'sSetPanel').scrollIntoView({behavior:'smooth',block:'center'}));
   $('sName').onchange=()=>change(()=>{ui.film.name=$('sName').value.trim()||'Новая сцена';$('sName').value=ui.film.name},{global:true});
   listen('sText',()=>{
     change(()=>{const [x,y]=localCenter(.5,.21);
       place(S.layer('text','Текст',x,y,{text:'Новая реплика',color:'#ffffff',size:max(16,round(ui.view[3]*.069/ui.content.camera.z)),stroke:true}))});
     $('sCaption').focus();$('sCaption').select();
   });
   listen('sImage',()=>{imageKind='image';$('sVisualFile').click()});
   listen('sBgFile',()=>{imageKind='set';$('sVisualFile').click()});
   listen('sSets',()=>{
     stopHere();modal('Фоны из роликов','sets');
     const list=item('div','','sScenes');
     for(const site of S.backdrops){
       const b=button('',async()=>{
         await library.ensure(site.ref);
         change(()=>{ui.content.bg={kind:'set',ref:site.ref,fit:true}});
         close();
       });
       const image=item('img');image.alt='';image.src=library.pack(site.ref.split('@')[0]).backdrop;
       b.dataset.set=site.ref;b.append(image,item('span',site.title));list.append(b);
     }
     panel.append(list);
   });
   $('sVisualFile').onchange=e=>{const f=e.target.files[0];e.target.value='';run(()=>addPicture(f))};
   $('sOpenFile').onchange=e=>{const f=e.target.files[0];e.target.value='';run(()=>openFile(f))};
   fileAction('sAudioFile','sMusicFile',addMusic);
   listen('sVisible',()=>change(a=>{a.visible=!a.visible}));
   listen('sLocked',()=>change(a=>{a.locked=!a.locked}));
   listen('sMirror',()=>change(a=>{a.flip=!a.flip}));
   listen('sCopy',()=>change(a=>{const b=S.clone(a);b.id=S.id();b.x+=ui.view[2]*.075/ui.content.camera.z;b.title=(a.title+' · копия').slice(0,115);place(b)}));
   listen('sRemove',()=>change(a=>{ui.content.layers.splice(ui.content.layers.indexOf(a),1);ui.selected=''}));
   for(const [id,k]of [['sAbove',1],['sBelow',-1]])listen(id,()=>change(a=>{
    const stack=ui.content.layers,i=stack.indexOf(a);if(!stack[i+k])return false;
    stack.splice(i,1);stack.splice(i+k,0,a);
   }));
   listen('sReset',()=>change(a=>{a.pose=FaceKit.update(S.zero(library.spec(a)),a.pose.face)},{reset:true}));
   listen('sPins',()=>change(a=>{a.pose.pins=[]},{reset:true}));
   listen('sAcross',()=>change(across,{keys:true}));
   $('sBone').onchange=e=>{ui.bone=e.target.value;inspector();repaint()};
   $('sTag').onchange=e=>change(a=>{a.tags=e.target.checked});
   $('sOutline').onchange=e=>change(a=>{a.stroke=e.target.checked});
   listen('sFree',()=>change(a=>substitute(a,library.model(a.model)),{reset:true}));
   slide('sScale',(v,a)=>a.scale=S.clamp(baseScale(a)*v/100,.003,80));
   slide('sAngle',(v,a)=>a.angle=+v*rad);slide('sOpacity',(v,a)=>a.opacity=+v/100);
   slide('sCaption',(v,a)=>a.text=v);slide('sInk',(v,a)=>a.color=v);
   slide('sJoint',(v,a)=>Pose.set(a.pose,library.spec(a).parts.find(b=>b.name===ui.bone),+v*rad));
   for(const k of ['X','Y'])$('s'+k).onchange=e=>change(a=>a[k.toLowerCase()]=S.clamp(+e.target.value,-50000,50000));
   listen('sSound',()=>{
     if(!ui.film.audio)return;
     if(!ui.playing)push(snap());else if(projectID.startsWith('preset:'))projectID=S.id();
     const a=ui.film.audio;a.muted=!a.muted;
     if(!a.volume){a.volume=1;a.muted=false}
     sound();inspector();persist();
   });
   listen('sNoAudio',()=>change(()=>{ui.film.audio=null;sound()},{global:true}));
   slide('sVolume',v=>{ui.film.audio.volume=+v/100;ui.film.audio.muted=false;music.volume=+v/100;$('sVolumeV').textContent=v+'%'},true);
   $('sDelay').onchange=e=>change(()=>ui.film.audio.offset=S.clamp(+e.target.value,-7200,7200),{global:true});
   slide('sColor',v=>ui.content.bg={kind:'color',color:v});
   listen('sClearBg',()=>change(()=>ui.content.bg={kind:'none'}));
   listen('sRestoreBg',()=>run(async()=>{
      const p=library.pack(ui.film.source),ref=ui.content.layers.find(l=>l.cel)?.cel.split('/')[0]||p.id+'@'+p.list[S.clamp(which,0,p.list.length-1)].start;
      await library.ensure(ref);change(()=>ui.content.bg={kind:'set',ref});
   }));
   listen('sBgAll',()=>change(()=>{for(const k of ui.film.keys)k.content.bg={...ui.content.bg}},{keys:true}));
   listen('sCamAll',()=>change(()=>{for(const k of ui.film.keys)k.content.camera={...ui.content.camera}},{keys:true}));
   listen('sResetCam',()=>change(()=>ui.content.camera={x:0,y:0,z:1}));
   slide('sZoom',v=>{
     const c=ui.content.camera,r=(+v/100)/c.z,[x,y,w,h]=ui.view;
     c.x=(x+w/2)*(1-r)+c.x*r;c.y=(y+h/2)*(1-r)+c.y*r;c.z=+v/100;
   });
   for(const k of ['X','Y'])$('sPan'+k).onchange=e=>change(()=>ui.content.camera[k.toLowerCase()]=S.clamp(+e.target.value,-50000,50000));
   $('sRatio').onchange=resizeFilm;
   document.addEventListener('keydown',e=>{
     if(!ui.open||ui.busy||document.querySelector("dialog[open]")||e.defaultPrevented||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;
     const mod=e.metaKey||e.ctrlKey;
     if(e.code==='Escape'){if(!input.cancel()){if(ui.recording)recordStop();else stopHere()}}
     else if(mod&&e.code==='KeyZ')run(()=>undo(!e.shiftKey));
     else if(mod&&e.code==='KeyS')archive();
     else if(mod)return;
     else if(e.code==='Space')play();
     else if(e.code==='KeyK')capture();
     else if(e.code==='KeyX')cut();
     else if(e.code==='Period'||e.code==='Comma')stepOne(e.code==='Period'?1:-1);
     else if(e.key==='ArrowRight'||e.key==='ArrowLeft')go(which+(e.key==='ArrowRight'?1:-1));
     else return;e.preventDefault();
   });
   window.addEventListener('resize',()=>{if(ui.open)layout()});
   window.addEventListener('pagehide',()=>{if(ui.open){recordStop();save()}});
   document.addEventListener('visibilitychange',()=>{if(document.hidden&&ui.open){stopHere();recordStop();save()}});
   if(window.ResizeObserver)new ResizeObserver(()=>{if(ui.open)layout()}).observe($('sHolder'));
   const last=$('scReturn');
   try{const id=localStorage.getItem('cova.last.scene');if(id){last.dataset.id=id;last.hidden=false}}catch{}
 }
 for(const node of document.querySelectorAll('#studio svg,#sDialog svg,#scEntry svg'))node.setAttribute('viewBox','0 0 24 24');
 attach();
 return {get open(){return ui.open},get state(){return ui},get cursor(){return which},get fullFrame(){return back},get time(){return clock},get dirty(){return modified},
   changeFace,stepOne,active,layout,input,read:safeFilm,draw,library,launch,exit,chooser,go,seek,play,capture,select,render,repaint,stopHere};
})();

;
/* Touch and desktop use the very same controls, not two copies of state. */
globalThis.tact=(()=>{
 'use strict';
 const paths={
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.2',
  smile:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 14q4 5 8 0M8.5 9v.6M15.5 9v.6',
  eyes:'M2 12Q12-3 22 12Q12 27 2 12M15.2 12a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 1 1 6.4 0',
  brow:'M2 10q4-4 8 0m4 0q4-4 8 0M4 15q2-2 5 0m6 0q2-2 5 0',
  mouth:'M2 12Q6 9 9 9q2 0 3 1 1-1 3-1 3 0 7 3-2 6-10 6T2 12Zm1 0q9 3 18 0',
  blink:'M2 9q10 10 20 0M6 12l-2 3m6-1-1 3m5-3 1 3m3-5 2 3',
  close:'M6 6l12 12M6 18 18 6',more:'M5 12v.1m7-.1v.1m7-.1v.1',
  zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6M7 10h6m-3-3v6',
  shrink:'M3 8h5V3m8 0v5h5m0 8h-5v5M8 21v-5H3',
  back:'M20 12H4m7-7-7 7 7 7',down:'m6 9 6 6 6-6',left:'M15 5 8 12l7 7',right:'M9 5l7 7-7 7',
  prev:'M5 5v14m13-14L9 12l9 7z',next:'M19 5v14M6 5l9 7-9 7z',
  play:'M7 4l13 8-13 8V4Z',pause:'M8 5v14M16 5v14',
  add:'M12 4v16M4 12h16',minus:'M5 12h14',new:'M12 2l10 10-10 10L2 12 12 2ZM9 12h6m-3-3v6',
  diamond:'M12 2l10 10-10 10L2 12 12 2Z',one:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2zm5 7 2-2v8M10 16h4',
  film:'M3 5q0-2 2-2h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5ZM7 3v18M17 3v18M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4',
  cam:'M3 7h4l2-3h6l2 3h4v13H3V7Zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  image:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M3 17l6-6 4 4 3-3 5 5M15 8h.3',
  layers:'M2 7l10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
  actor:'M15 7A4 4 0 1 1 7 7a4 4 0 1 1 8 0M3 21v-2a6 6 0 0 1 6-5h4a6 6 0 0 1 6 5v2',
  actors:'M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6M17 4q6 3 0 6m1 5q4 1 4 5',
  person:'M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20a6 6 0 0 1 6-6h3q3 0 4 2M19 7v7m-3.5-3.5h7',
  pose:'M14 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M3 7l8 3 10-5m-9 5-1 5-5 6m5-6 6 6',
  points:'M6.5 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0m7.5 11a2 2 0 1 1-4 0 2 2 0 1 1 4 0m-14-2 5-7m3 0 5 7',
  tune:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  reset:'M4 9a8.5 8.5 0 1 1 1 8M4 4v6h6',
  check:'M4 12l5 5L20 6',undo:'M9 5l-6 6 6 6M3 11h11a6 6 0 0 1 6 6v2',redo:'M15 5l6 6-6 6m6-6H10a6 6 0 0 0-6 6v2',
  loop:'M3 11V9a3 3 0 0 1 3-3h14l-3-3m0 6 3-3M21 13v2a3 3 0 0 1-3 3H4l3 3m0-6-3 3',
  refresh:'M19 5v5h-5M5 19v-5h5m9-4a7.5 7.5 0 0 0-14-2m0 6a7.5 7.5 0 0 0 14 2',
  erase:'M3 13 14 2l8 8-11 11H8L3 16q-1-1 0-3M7 10l8 8m6 3H10',
  fav:'M12 3l2.8 5.6L21 9.5l-4.5 4.4 1 6.2L12 17l-5.6 3 1-6.2L3 9.5l6.2-.9Z',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  tiles:'M3 4h7v6H3zm11 0h7v6h-7zM3 14h7v6H3zm11 0h7v6h-7z',
  mirror:'M12 3v18M3 17l5-10v10H3ZM21 17 16 7v10h5Z',
  up:'m5 14 7-7 7 7',trash:'M4 6h16m-11 0V3h6v3m-9 0 1 15h10l1-15m-8 4v7m4-7v7',
  copy:'M8 8h13v13H8zM3 16V3h13',open:'M3 18V5h6l3 3h8v3M3 19l3-8h16l-3 8z',
  save:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',share:'M12 15V3m-5 5 5-5 5 5M6 11H4v10h16V11h-2',
  export:'M12 15 21 6m-7 0h7v7M9 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-6',
  guide:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .4-1 2m0 3v.2',
  show:'M2 12Q12-3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  hide:'M3 3l18 18M10 5q7-1 12 7l-3 4m-3 2Q9 22 2 12l4-5m3 3a3 3 0 0 0 4 5',
  fit:'M8 3H3v5m13-5h5v5m0 8v5h-5M8 21H3v-5M8 12h8m-4-4v8',
  sound:'M3 10h4l5-5v14l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12',
  cut:'M9 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0zm0 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0zM8 9l13 10M8 15l4-3m3-2 6-5',
  cap:'M4 8V5h16v3M12 5v14M8 19h8',
  mute:'M3 10h4l5-5v14l-5-5H3zM16 10l5 5m0-5-5 5',
  fall:'M14 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M4 12q8-3 16 0M12 11v9M8 16l4 4 4-4',
  moreV:'M12 5v.1m0 7v.1m0 7v.1'
 };
 function el(tag,cls='',id=''){const x=document.createElement(tag);if(cls)x.className=cls;if(id)x.id=id;return x}
 function icon(name){
   const x=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(x.namespaceURI,'path');
   x.setAttribute('viewBox','0 0 24 24');x.setAttribute('aria-hidden','true');x.setAttribute('class','sym');
   p.setAttribute('d',paths[name]||paths.more);
   if(['more','moreV'].includes(name))p.setAttribute('stroke-width',4);
   if(name==='pause')p.setAttribute('stroke-width',3.4);
   if(name==='play')p.setAttribute('fill','currentColor');
   x.append(p);return x
 }
 function label(target,name,title,txt=''){
   const b=typeof target==='string'?$(target):target;
   b.title=title;b.setAttribute('aria-label',title);b.replaceChildren(icon(name));
   if(txt){const s=el('span');s.textContent=txt;b.append(s)}
   b.classList.toggle('square',!txt);b.dataset.icon=name;return b;
 }
 function btn(name,title,fn,txt='',id=''){
   const b=label(el('button','',id),name,title,txt);
   if(fn)b.onclick=fn;return b;
 }
 function mount(name,...items){
   const box=typeof name==='string'?$(name):name;
   for(let t of items)box.append(typeof t==='string'?$(t):t);
   return box
 }
 function press(b,v){if(typeof b==='string')b=$(b);if(b.getAttribute('aria-pressed')!==String(!!v))b.setAttribute('aria-pressed',String(!!v))}
 const phone=matchMedia('(max-width: 900px), (max-height: 560px)');
 const landscape=matchMedia('(max-height: 560px) and (min-width: 464px) and (orientation: landscape)');
 const cast=()=>studio.open;
 const active=()=>cast()?studio.active():puppet;
 const which=()=>cast()?studio.cursor:editor.cursor;
 const act=(id,sceneId=id)=>$(cast()?sceneId:id).click();
 const one=sign=>cast()?studio.stepOne(sign):editor.faceFrame(sign);
 let page='',ink='',tool='',roomID=null,refreshID=0,toastTime=0;
 const q=s=>document.querySelector(s);
 const menus=$('smallMenu');
 function report(message){
  clearTimeout(toastTime);$('sToast').textContent=message;$('sToast').hidden=false;
  toastTime=setTimeout(()=>$('sToast').hidden=true,1600)
 }
 function dialog(title,entries){
   $('menuTitle').textContent=title;$('menuBody').replaceChildren();
   for(const [name,title,fn,desc]of entries){
     if(!name){const h=el('p');h.textContent=title;$('menuBody').append(h);continue}
     const b=btn(name,title,()=>{menus.close();if(typeof fn==='string')$(fn).click();else fn?.()},title);
     if(desc){const d=el('small');d.textContent=desc;b.lastChild.append(d)}
     b.append(icon('right'));$('menuBody').append(b)
   }
   if(!menus.open)menus.showModal();menus.scrollTop=0;
 }
 for(const [d,btnId]of [['smallMenu','hideSmallMenu'],['faceInfo','faceInfoClose']]){
   const a=$(d);
   label(btnId,'close','Закрыть').onclick=()=>a.close();
   a.addEventListener('click',e=>{if(e.target===a){const r=a.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)a.close()}});
 }

 function downloadMenu(){
   if(cast()){act('sExport');return}
   const full=editor.json().keys.length>=2;
   const list=[['cam','Прозрачный PNG','exportPng','Текущая поза и мимика'],['save','Сохранить позу','save','Редактируемый файл JSON']];
   if(editor.json().keys.length)list.push(['film','Сохранить анимацию','saveClip','Положение и лицо во всех ключах']);
   if(full)list.unshift(['export','Анимация или серия PNG',()=>{open('time');$('bakeBox').hidden=false;$('bakeBox').scrollIntoView({block:'nearest'})},'APNG или архив ZIP']);
   list.push(['open','Открыть позу или анимацию','loadClip']);
   dialog('Файлы и экспорт',list)
 }
 async function share(){
   const url=Assets.hosted?location.href:globalThis.CovaLink;
   if(!url)return report('Ссылка на студию недоступна');
   if(navigator.share&&phone.matches){
     try{await navigator.share({title:'Cova-Mira',url});return}catch(e){if(e.name==='AbortError')return}
   }
   dialog('Поделиться редактором',[]);
   const box=$('menuBody'),p=el('p');
   p.textContent='Откройте ссылку или отсканируйте код на телефоне. Все, у кого есть полная ссылка, получат редактор и примеры. Ваши проекты останутся в этом браузере.';
   box.append(p);
   if(globalThis.MakeQR){
     const m=MakeQR(url),n=m.size+8,cv=el('canvas'),g=cv.getContext('2d');
     cv.width=cv.height=n*8;cv.className='linkQR';
     g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.fillStyle='#1d1841';
     for(let y=0;y<m.size;y++)for(let x=0;x<m.size;x++)if(m.get(y,x))g.fillRect((x+4)*8,(y+4)*8,8,8);
     box.append(cv)
   }
   const link=el('input');link.readOnly=true;link.value=url;link.setAttribute('aria-label','Ссылка на редактор');
   link.addEventListener('click',()=>link.select());
   const b=btn('copy','Скопировать ссылку',async()=>{
     link.select();
     try{
       if(navigator.clipboard)await navigator.clipboard.writeText(url);else if(!document.execCommand('copy'))throw Error();
       label(b,'check','Ссылка скопирована','Ссылка скопирована')
     }catch{label(b,'copy','Скопируйте выделенный адрес','Скопируйте выделенный адрес')}
   },'Скопировать ссылку');
   box.append(link,b)
 }
 function guide(){
   dialog('Быстрый старт',[
    [null,'Тяните за туловище, чтобы переместить героя, за кисть или стопу, чтобы согнуть конечность. Наклоняйте голову за лицо. Можно выбрать точку и указать новое место вторым касанием.'],
    ['smile','Мимика',()=>open('face'),'На крупном плане коснитесь глаза, брови или рта и выберите вырезку. Потяните деталь, чтобы сдвинуть её. Лупа в палитре открывает поиск.'],
    ['new','Кадры',()=>open('time'),'Добавьте позу ромбом с плюсом. Нажмите на номер кадра для перехода. Для одной картинки в «Мимике» откройте «До ключа» и выберите «Только один кадр видео».'],
    ['actors',cast()?'Слои':'Добавить героя',cast()?()=>{if(phone.matches)open('cast');else $('sCast').querySelector('button')?.focus()}:'scAdd','Нажмите на нужного персонажа на сцене или выберите его в списке.'],
    ['tiles','Сценарии',cast()?'sBrowse':'scPresets','Здесь хранятся исходные сцены и ваши местные проекты. Для переноса на другое устройство скачайте проект.'],
    ['save',cast()?'Сохранить проект':'Поза и анимация',cast()?'sSave':downloadMenu]
   ])
 }
 function rename(){
   const n=window.prompt('Название сцены',$('sName').value);
   if(n?.trim()){$('sName').value=n.trim().slice(0,128);$('sName').dispatchEvent(new Event('change'))}
 }
 function more(){
   const options=[
    ['tiles','Сценарии и проекты',cast()?'sBrowse':'scPresets'],
    ...(!cast()&&!$('scReturn').hidden?[['play','Продолжить сцену','scReturn']]:[]),
    ...(cast()?[
     ['actors','Добавить персонажа','sAdd'],
     ...(phone.matches?[['cap','Добавить текст','sText'],['image','Добавить предмет','sImage'],['actor','Название сцены',rename]]:[]),
     ['image','Фон и камера',()=>{open('settings');$('sSetPanel').open=true;$('sAudioPanel').open=false}],
     ['sound','Звуковая дорожка',()=>{open('settings');$('sAudioPanel').open=true;$('sSetPanel').open=false}],
     ['save','Сохранить проект','sSave'],
     ['back','К отдельному персонажу','sBack']
    ]:[
     ['person','Создать сцену с героями','scAdd'],
     ['layers','Детали и спрайты',()=>open('parts')],
     ['image','Исходный кадр',()=>open('source')],
     ['fall','Физика и каркас',()=>{open('pose');$('liveControls').open=true;$('liveControls').scrollIntoView({block:'nearest'})}],
     ['open','Открыть позу или анимацию','loadClip']
    ]),
    ['export','Экспорт',downloadMenu],
    ...((Assets.hosted||globalThis.CovaLink)?[['share','Поделиться редактором',share,'Без ваших личных проектов']]:[]),
    ['guide','Как пользоваться',guide]
   ];
   dialog('Ещё',options)
 }
 const room=q('main'),studioBox=$('studio'),sWork=q('.sWorkspace');
 const single=q('.canvasCard'),group=q('.sMain'),gallery=q('.gallery'),library=q('.sLibrary');
 const to=(parent,c,id='')=>{const e=el('div',c,id);mount(parent,e);return e};
 const createPage=(root,id,...nodes)=>{
    const panel=to(root,'page page-'+id);panel.dataset.module=id;mount(panel,...nodes);return panel
 };
 const pageNames={pose:'Поза',face:'Мимика',time:'Кадры',cast:'Герои',settings:'Сцена',parts:'Детали',source:'Исходник'};
 const specs=[['pose','pose'],['smile','face'],['film','time']];
 const navBtn=(name,id,klass='')=>{
    const title=pageNames[id];
    const b=btn(name,title,()=>{if(id==='menu')return more();open(id===page&&phone.matches?'':id)},title);
    b.dataset.tool=id;if(klass)b.classList.add(klass);return b
 };
 function makeRoom(root,art,people,time){
   root.classList.add('room');
   people.classList.add('actorPanel');art.classList.add('viewport');
   const center=to(root,'middle'),aside=to(root,'tray');
   mount(center,art,time);time.classList.add('transport');
   const dragBar=to(aside,'grip'),nav=to(aside,'deskNav'),s=to(aside,'pages');
   const name=el('b','trayTitle');
   mount(dragBar,name,btn('close','Закрыть панель',()=>open('')));
   for(const [k,id]of specs)nav.append(navBtn(k,id));
   createPage(s,'face');
   return s;
 }
 const soloPages=makeRoom(room,single,gallery,$('timeline'));
 const scenePages=makeRoom(sWork,group,library,q('.sTimebox'));
 $('posePanel').hidden=true;
 label('scPresets','tiles','Сценарии и проекты','Сценарии');
 label('scAdd','person','Добавить второго персонажа','Добавить героя');
 label('scReturn','play','Продолжить сцену','Продолжить');
 label('sBrowse','tiles','Сценарии и проекты','Сценарии');
 label('sBack','back','К отдельному персонажу');
 label('sExport','export','Экспорт сцены','Экспорт');
 label('sSave','save','Скачать проект');
 label('sAdd','person','Добавить персонажа','Добавить героя');
 label('sText','cap','Добавить текст','Текст');label('sImage','image','Добавить картинку','Фото');
 const brand=q('.brand');$('mark').append(brand);
 $('pickTitle').append(icon('down'));
 let returnTo='';
 $('pickTitle').onclick=()=>{
   if(page==='cast'){open(returnTo);return}
   returnTo=page==='face'||page==='time'?page:'';open('cast')
 };
 mount('projectLink','scPresets','scReturn','sBack','sBrowse');
 $('scPresets').title='Открыть сценарий, черновик или проект';
 const pExport=btn('export','Сохранить позу или анимацию',downloadMenu,'Экспорт','pExport');
 pExport.classList.add('act');
 const pShare=btn('share','Поделиться редактором',share,'','pShare');
 pShare.hidden=!(Assets.hosted||globalThis.CovaLink);
 mount('headTools',pShare,'sSave','sExport',pExport,btn('more','Ещё',more,'','pMenu'));
 mount('mobileHistory',btn('undo','Отменить',()=>act('undo','sUndo'),'','hUndo'),btn('redo','Повторить',()=>act('redo','sRedo'),'','hRedo'));
 document.body.prepend($('appBar'));q('header').hidden=true;$('scEntry').hidden=true;
 mount('handTools',navBtn('actors','cast'),...specs.map(([name,id])=>navBtn(name,id)),btn('more','Ещё',more,'Ещё','handMenu'));
 q('.sTop').hidden=true;
 const closePeople=btn('close','Закрыть список',()=>open(''));
 closePeople.classList.add('closePeople');q('.gallery .cap').append(closePeople);
 const closeLayers=btn('close','Закрыть список',()=>open(''));
 closeLayers.classList.add('closePeople');q('.sLibrary .sRow').append(closeLayers);
 const searchBar=el('label','searchCast'),input=el('input','','findActor');
 input.type='search';input.placeholder='Найти образ';input.setAttribute('aria-label',input.placeholder);
 searchBar.append(icon('search'),input);gallery.insertBefore(searchBar,$('list'));
 input.oninput=()=>{
   let n=0;
   Array.from($('list').children,(b,i)=>{
    b.hidden=!models[i].label.toLowerCase().includes(input.value.toLowerCase().trim());n+=Number(!b.hidden)
   });
   $('position').textContent=n+' / '+models.length
 };
 for(const b of $('list').children)b.addEventListener('click',()=>{if(phone.matches)open(returnTo);input.value='';input.oninput()});
 $('sCast').addEventListener('click',e=>{if(e.target.closest('button')&&phone.matches)open(returnTo)});
 $('sText').addEventListener('click',()=>{open('pose');requestAnimationFrame(()=>{$('sCaption').focus();$('sCaption').select()})});
 const extra=to(gallery,'addBar');mount(extra,'scAdd');
 library.insertBefore($('sAdd'),q('.sMore'));
 const cameraBar=to(library,'cameras');
 mount(cameraBar,btn('image','Фон и камера',()=>{open('settings');$('sSetPanel').open=true},'Фон'),btn('sound','Звук',()=>{open('settings');$('sAudioPanel').open=true},'Звук'));
 const title=el('h3','tinyTitle');title.textContent='Поворот детали';
 const tools=createPage(soloPages,'pose',title,'tuneBar','guide','actions');
 const modelTools=to(tools,'modelTools');
 mount(modelTools,btn('layers','Детали',()=>open('parts'),'Детали'),btn('image','Исходник',()=>open('source'),'Исходник'));
 createPage(soloPages,'time','movieTools',q('.savebar'),'bakeBox','clipStatus');
 createPage(soloPages,'parts','skinPanel');
 const sourcePage=createPage(soloPages,'source','sourceNote',btn('back','Вернуться к позе',()=>open(phone.matches?'':'pose'),'К позе'));
 const backParts=btn('back','Закончить редактирование деталей',()=>open(phone.matches?'':'pose'),'К позе');
 $('skinPanel').prepend(backParts);
 createPage(scenePages,'pose','sProps');
 createPage(scenePages,'time','sTiming');
 createPage(scenePages,'settings',q('.sSettings'));
 q('.sInspector').hidden=true;
 for(const pane of [soloPages,scenePages]){
   const isScene=pane===scenePages,p=pane.querySelector('.page-time');
   const h=el('h3','tinyTitle');h.textContent='Длительность и переход';
   const emp=el('p','emptyKeys');emp.textContent='Сохраните первую позу кнопкой с ромбом. Передвиньте героя и добавьте следующий кадр.';
   const plus=btn('new','Добавить кадр',()=>act('add','sKey'),'Добавить кадр');
   plus.classList.add('act','emptyKeys');p.prepend(h,emp,plus);
   const prev=btn('left','Ключ назад',()=>isScene?act('sPrev'):editor.go(editor.cursor-1));
   const next=btn('right','Ключ вперёд',()=>isScene?act('sNext'):editor.go(editor.cursor+1));
   const pager=mount(el('div','timePager'),prev,el('b'),next);
   p.insertBefore(pager,h)
 }
 label('prev','left','Предыдущий образ');label('next','right','Следующий образ');
 label('poseReset','reset','Сбросить позу');label('exportPng','cam','Сохранить PNG');
 label('handles','points','Показать точки');label('sDots','points','Показать точки');
 label('sView','fit','Изменить масштаб просмотра','Крупнее');
 label('add','new','Добавить кадр · K','Кадр');label('play','play','Пуск · Пробел');
 label('sample','play','Посмотреть пример','Пример');
 label('sKey','new','Добавить кадр · K','Кадр');
 label('sReplace','refresh','Обновить текущий кадр');
 label('updateKey','refresh','Обновить текущий кадр','Обновить');
 for(const [id,side,txt]of [['moveLeft','left','Кадр влево'],['moveRight','right','Кадр вправо'],['delKey','trash','Удалить кадр'],['sLeft','left','Кадр влево'],['sRight','right','Кадр вправо'],['sCopy','copy','Копия слоя'],['sMirror','mirror','Отразить слой'],['sAbove','up','Выше'],['sBelow','down','Ниже']])label(id,side,txt,['sAbove','sBelow'].includes(id)?txt:'');
 label('sCut','cut','Разделить в этом месте','Разделить');
 label('sReset','reset','Сбросить позу','Сбросить');
 label('sChange','actor','Другой образ','Образ');
 label('sFree','points','Перейти на полный каркас','Каркас');
 label('sDub','layers','Записать движение выбранного слоя','Записать слой');
 label('loadClip','open','Открыть позу или анимацию','Открыть');
 label('saveClip','save','Сохранить файл анимации','Проект');
 label('bake','export','Выбрать формат экспорта','Экспорт');
 label('sClearBg','erase','Прозрачный фон');
 label('sBgFile','open','Загрузить фон','Свой');
 label('sSets','image','Выбрать фон из роликов','Фоны');
 label('sRestoreBg','reset','Вернуть исходный фон');
 label('otherBend','refresh','Сменить направление сгиба','Сменить сгиб');
 label('sOther','refresh','Изменить направление сгиба','Сменить сгиб');
 const pStrip=q('#timeline .playbar'),sStrip=q('.sTransport');
 const pPrev=btn('prev','На один кадр назад',()=>one(-1),'','pPrev'),pNext=btn('next','На один кадр вперёд',()=>one(1),'','pNext');
 mount(pStrip,'play',pPrev,pNext,'time','ruler','sample','add');
 q('.titlebar').hidden=true;
 mount(q('.sJog'),'sPlay','sBackOne','sForthOne','sClock');
 mount('sFrameTools','sCut','sLoop','sOnion','sPrev','sNext','sPosition');
 label('sBackOne','prev','На один кадр назад');label('sForthOne','next','На один кадр вперёд');
 const name=q('.sTitle');$('sShot').before(name);$('sShot').hidden=true;
 const header=single.querySelector('.row');
 mount(header,'poseFloat','poseBar');
 const whole=el('div','motionButtons');mount(whole,'sCancel','sOther');
 $('sHolder').append(whole);
 const l=to(q('.stage'),'motionButtons');mount(l,'cancelTarget');
 for(const x of [$('sUndo'),$('sRedo'),$('undo'),$('redo'),$('sSound'),$('sLocked'),$('sRemove'),$('sPlay'),$('sLoop'),$('sOnion'),$('sDelete')])x.classList.add('square');
 mount(q('.sLibrary .sMore'),'sText','sImage');
 for(const x of [q('.stage'),$('sHolder')])x.append(btn('guide','Подсказки',guide,''));
 for(const x of [q('.sLibrary .sMore'),cameraBar,whole,modelTools])x.classList.add('pairs');
 const b=btn('actors','Добавить персонажа','', 'Добавить героя','sStart');
 b.onclick=()=>act('sAdd');b.classList.add('act');$('sHolder').append(b);
 let lastAvatar;
 const reflect=(b,prop,v)=>{if(b[prop]!==v)b[prop]=v};
 const frameIndex=btn('film','Перейти к кадру',()=>{
   const max=Number(frameIndex.dataset.max);
   const n=Number(window.prompt('Кадр от 1 до '+max,frameIndex.dataset.value));
   if(!Number.isFinite(n)||n<1||n>max)return;
   const t=(Math.round(n)-1)/(cast()?studio.state.film.fps:editor.faceRate());
   const scrub=$(cast()?'sRuler':'scrub');
   scrub.value=t;
   scrub.dispatchEvent(new Event('input'));scrub.dispatchEvent(new Event('change'))
 },'1','frameIndex');
 frameIndex.hidden=true;
 function showClock(n,f,multi){
   reflect(frameIndex,'hidden',!n||!!studio.state.recording||!multi&&!['pose','rig'].includes(mode));
   if(frameIndex.hidden)return;
   const rate=multi?f.fps:editor.faceRate(),d=multi?SceneKit.nframes(f):Math.max(1,Math.round(Pose.duration(f)*rate)+(f.loop?0:1));
   const pos=Math.min(d,1+Math.floor((multi?studio.time:editor.clock)*rate+1e-6));
   const label=pos+' / '+d;
   if(frameIndex.lastChild.textContent!==label){
     frameIndex.lastChild.textContent=label;frameIndex.dataset.value=pos;frameIndex.dataset.max=d;
     frameIndex.title='Кадр '+pos+' из '+d+' · '+Math.round(rate)+' к/с';
     frameIndex.setAttribute('aria-label','Перейти к кадру · '+label)
   }
 }
 function syncControls(){
   const multi=cast(),a=active();
   const solo=multi?null:editor.json(),f=multi?studio.state.film:solo;
   const running=multi?studio.state.playing:editor.playing;
   const n=f.keys.length,cursor=which(),phoneNow=phone.matches;
   showClock(n,f,multi);
   const current=multi?a?.title||'Сцена':puppet.spec.title;
   const avatar=multi?a?.cel?studio.library.slot(a.cel)?.data.thumb:a?.model?icons[models.indexOf(studio.library.model(a.model))]:'':icons[idx];
   const thumb=$('pickTitle').firstElementChild;
   if(lastAvatar!==avatar){thumb.hidden=!avatar;lastAvatar=avatar;if(avatar)thumb.src=avatar;else thumb.removeAttribute('src')}
   const info=$('pickTitle').children[1];if(info.textContent!==current)info.textContent=current;
   reflect($('hUndo'),'disabled',$(multi?'sUndo':'undo').disabled);reflect($('hRedo'),'disabled',$(multi?'sRedo':'redo').disabled);
   reflect($('sStart'),'hidden',!multi||!!studio.state.content.layers.length||!!studio.state.busy);
   if(!multi){
    const fps=editor.faceRate(),t=Math.round(editor.clock*fps);
    reflect(pPrev,'disabled',!n||t<=0);reflect(pNext,'disabled',!n||t>=Math.round(Pose.duration(solo)*fps)-(solo.loop?1:0));
    reflect(pPrev,'hidden',!n);reflect(pNext,'hidden',!n);
    if($('play').dataset.icon!==(running?'pause':'play')||!$('play').querySelector('svg'))label('play',running?'pause':'play',running?'Пауза':'Пуск · Пробел');
   }else{
    const visible=$('sVisible').getAttribute('aria-pressed')==='true';
    if(!$('sVisible').querySelector('svg'))label('sVisible',visible?'show':'hide',visible?'Скрыть слой':'Показать слой');
   }
   const p=(multi?scenePages:soloPages).querySelector('.timePager');
   reflect(p,'hidden',!n);
   if(n){
     const h='Ключ '+(cursor+1)+' / '+n;if(p.children[1].textContent!==h)p.children[1].textContent=h;
     reflect(p.children[0],'disabled',cursor<1);reflect(p.children[2],'disabled',cursor>=n-1)
   }
   const d=document.body.dataset;
   if(d.keys!==(n?'yes':'no'))d.keys=n?'yes':'no';
   if(d.playing!==String(running))d.playing=String(running);
   if(d.dub!==String(!!studio.state.recording))d.dub=String(!!studio.state.recording);
   if(!multi&&puppet&&mode==='rig'&&(page==='face'||page==='parts'))open(phoneNow?'':'pose');
 }


 function layout(){
   cancelAnimationFrame(refreshID);
   refreshID=requestAnimationFrame(()=>{
    if(cast())studio.layout();else if(puppet)studioStage.size();
    const chosen=$(cast()?'sKeys':'keys').querySelector('[aria-pressed=true]');
    if(chosen&&chosen.offsetWidth)chosen.scrollIntoView({block:'nearest',inline:'nearest'});
    globalThis.palette?.resize();
   })
 }
 function open(id,switched=false){
   const multi=cast(),small=phone.matches;
   if(id==='menu')return more();
   if(id!=='cast')returnTo='';
   if(!small&&(!id||id==='cast'))id='face';
   if(multi&&['parts','source'].includes(id))id='pose';
   if(!multi&&id==='settings')id='pose';
   if(!switched&&multi&&!studio.state.busy&&!studio.state.playing)studio.input.cancel();
   if(!multi&&puppet){
     const m=id==='parts'||id==='source'?id:'pose';
     if((mode!=='rig'||['face','parts','source','time'].includes(id))&&m!==mode)setMode(m);
     if(id==='face')direct.cancel()
   }
   const host=multi?scenePages:soloPages;
   const dest=host.querySelector('.page-face');
   if($('faceTool').parentElement!==dest)dest.append($('faceTool'));
   const stage=multi?$('sHolder'):q('.stage');
   if($('faceClose').parentElement!==stage)mount(stage,'faceClose','zoomFace',frameIndex);
   if(!switched&&id&&page!==id)document.body.classList.remove('expandTool');
   if(!id)document.body.classList.remove('expandTool');
   page=id;document.body.dataset.panel=id;
   for(const b of document.querySelectorAll('[data-tool]'))press(b,b.dataset.tool===page);
   for(const p of host.children)p.hidden=p.dataset.module!==page;
   host.parentElement.querySelector('.trayTitle').textContent=pageNames[id]||'';
   if(!switched&&page==='pose'&&multi&&!studio.state.content.layers.length)$('sAdd').click();
   globalThis.palette?.toggle(page==='face',switched);
   if(page==='cast')requestAnimationFrame(()=>{const b=$(multi?'sCast':'list').querySelector('[aria-pressed=true]');b?.scrollIntoView({block:'nearest',inline:'nearest'})});
   layout()
 }
 function syncRoom(){
   const flag=cast();
   if(roomID!==flag){
     roomID=flag;
     if(!flag&&$('findActor').value){input.value='';input.oninput()}
     open(phone.matches?'':flag?'pose':'face',true)
   }
 }
 function tick(){
   if(puppet){syncRoom();syncControls();globalThis.palette?.tick()}
   requestAnimationFrame(tick)
 }
 document.addEventListener('keydown',e=>{
   if(document.querySelector('dialog[open]')||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)||e.metaKey||e.ctrlKey||e.altKey)return;
   if(e.key==='Escape'&&((page&&phone.matches)||['parts','settings','source'].includes(page)||globalThis.palette?.zoomed)){
      e.preventDefault();if(globalThis.palette?.zoomed)globalThis.palette?.zoom(false);else open(phone.matches?'':'pose')
   }else if(e.code==='KeyF'&&!e.shiftKey){e.preventDefault();open('face')}
 },true);
 for(const grip of document.querySelectorAll('.grip')){
   let drag=null;
   grip.onpointerdown=e=>{if(e.target.closest('button')||landscape.matches)return;drag=e.clientY;grip.setPointerCapture(e.pointerId)};
   grip.onpointerup=e=>{
     if(drag===null)return;
     const delta=e.clientY-drag;drag=null;
     if(delta>30&&(!document.body.classList.contains('expandTool')||delta>90))open('');
     else{document.body.classList.toggle('expandTool',Math.abs(delta)<14?!document.body.classList.contains('expandTool'):delta<0);layout()}
   };
   grip.onpointercancel=()=>drag=null;
 }
 $('sPropsJump').onclick=()=>open('pose');
 window.addEventListener('resize',layout);
 phone.addEventListener('change',()=>open(phone.matches?'':page||'face',true));
 // A software keyboard can change the visual viewport without firing a
 // CSS media query. Reserve the remaining space for search and results.
 let dismiss;
 function keyboard(){
   const v=window.visualViewport,h=Math.round(v?.height||innerHeight);
   const s=document.documentElement.style;
   if(v&&v.scale>1.02)return;
   s.setProperty('--actual',h+'px');
   const typing=phone.matches&&['faceQuery','findActor'].includes(document.activeElement?.id);
   document.body.classList.toggle('searching',typing&&(h<665||h<innerHeight*.82));
   document.body.classList.toggle('tinyKeyboard',typing&&h<307);
   s.setProperty('--panTop',Math.round(v?.offsetTop||0)+'px');
   layout()
 }
 for(const field of [$('faceQuery'),$('findActor')]){
   field.enterKeyHint='done';
   field.addEventListener('focus',()=>{clearTimeout(dismiss);keyboard()});
   field.addEventListener('blur',()=>{clearTimeout(dismiss);dismiss=setTimeout(keyboard,125)});
   field.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();field.blur()}})
 }
 window.visualViewport?.addEventListener('resize',keyboard);
 window.visualViewport?.addEventListener('scroll',()=>{if(document.body.classList.contains('searching'))keyboard()});
 keyboard();
 if(window.ResizeObserver)new ResizeObserver(layout).observe(q('.stage'));
 document.body.classList.add('workbench');
 requestAnimationFrame(tick);
 return {el,icon,btn,mount,label,press,report,dialog,open,guide,layout,phone,landscape,share,cast,get page(){return page}};
})();

;
/* Palette for single poses and scenes. Every option is a registered
   fragment of a decoded source frame. The pictograms are controls only. */
globalThis.palette=(()=>{
 'use strict';
 const A=FaceKit,U=tact,{btn,el,icon,label,press,mount,report}=U;
 const {abs,round,min,max,cos,sin,PI}=Math,clamp=(x,a,b)=>min(b,max(a,x));
 const groups=[['smile','Эмоции',[0,1,2,3,4]],['eyes','Глаза',[0,1]],['brow','Брови',[3,4]],['mouth','Рот',[2]]];
 const handpicked=[1107,1105,1108,1133,500,1163,499,1106,1248,1159,991,1002,979,990,1018,575,1264,894,224,1257,1137,1129,684,1016,1017,634,780,444,981,1231,1037,1255,986,1039,1043,697,976,1009,1013];
 const phoneSource=btn('info','Источник и PNG',()=>$('faceSource').click(),'','faceData');
 const phoneReset=btn('reset','Вернуть исходное лицо',()=>$('faceUndo').click(),'','faceOriginal');
 $('faceFoot').prepend(phoneSource,phoneReset);
 const preset=[['diamond','До ключа','До следующего ключа'],['one','1 кадр','Только один кадр видео'],['layers','Все кадры','Все ключи персонажа']];
 const scopes=['key','frame','all'];
 const edits=[['По горизонтали',-65,65,1,100,'%'],['По вертикали',-65,65,1,100,'%'],['Размер',25,220,1,100,'%'],['Наклон',-90,90,1,180/PI,'°']];
 let active=false,zoomed=false,tab=0,side=0,scope=0,filter='top',knobs=false,search=false;
 let subject='',lastFace='',seen='',lastTime='',imageStamp='',stamp=0,found=[],limit=0,group='',selectId=null;
 let merged=false,drag=null,shownGrid='',picking=false;
 const grid=$('faceGrid'),photo=$('facePhoto'),small=$('faceAvatar').firstChild;
 const favorites=new Set();
 try{for(let key of JSON.parse(localStorage.getItem('cova.favorite.1')||'[]'))if(Number.isInteger(key))favorites.add(key)}catch{}
 function star(n){
   if(n==null||!A.row(n))return;
   if(favorites.has(n))favorites.delete(n);else favorites.add(n);
   try{localStorage.setItem('cova.favorite.1',JSON.stringify([...favorites]))}catch{}
   marked();if(filter==='fav')list(true)
 }
 const pad=n=>String(n).padStart(3,'0');
 const name=r=>r?.label||'Ролик '+pad(r.source[0]);
 const meta=r=>'№ '+pad(r.source[0])+' · '+(+r.seconds.toFixed(2)).toString().replace('.',',')+' с';
 const who=()=>studio.open?studio.active():null;
 const person=()=>studio.open?who()?.type==='actor'?who():null:puppet;
 const key=()=>studio.open?(person()?.cel||person()?.model):puppet?.spec.id;
 const face=()=>studio.open?person()?.pose.face:editor.pose?.face;
 const slots=()=>side?[groups[tab][2][side-1]]:groups[tab][2];
 const canEdit=()=>!!person()&&(!studio.open||(!who().locked&&who().visible&&!studio.state.busy));
 const actorTitle=()=>studio.open?person()?.title:puppet.spec.title;
 const target=()=>A.target(key());
 const withKeys=()=>studio.open?!!studio.state.film.keys.length:editor.keyCount>0;
 const rate=()=>studio.open?studio.state.film.fps:editor.faceRate();
 const status=()=>studio.open?studio.state.playing:editor.playing;
 function setTab(i){
   if(i!==tab||side){side=0;tab=i}
   knobs=false;selectId=null;lastFace=shownGrid='';reveal();latch(true)
 }
 function scopeUI(){
    const many=withKeys(),rec=studio.open&&studio.state.recording;
    $('faceScope').hidden=!many||rec;$('faceOne').hidden=!many||rec;
    const [symbol,title,tip]=preset[scope];
    label('faceScope',symbol,tip,title);$('faceScope').append(icon('down'));
    press('faceScope',scope!==0);
    const bt=rec||!many?'Закрыть глаза':'Моргнуть';
    if($('faceRewind').lastChild.textContent!==bt)label('faceRewind','blink',bt,bt);
    $('faceRewind').title=rec||!many?'Закрыть глаза':'Моргание на один кадр';
    $('faceRewind').setAttribute('aria-label',$('faceRewind').title);
    press('faceOne',scope===1);
    $('faceFoot').classList.toggle('noKeys',!many||rec)
 }
 function chooseScope(k){scope=k;scopeUI()}
 function reveal(){
   Array.from($('faceTabs').children).forEach((b,i)=>press(b,i===tab));
   const eyes=tab===1||tab===2;
   $('faceSides').hidden=!eyes;
   Array.from($('faceSides').children).forEach((b,i)=>press(b,i===side));
   $('faceLabel').hidden=eyes;
   $('faceFind').hidden=!search||knobs;grid.hidden=knobs;$('faceParams').hidden=!knobs;
   press('faceSearch',search);press('faceTune',knobs);
   $('faceTool').dataset.part=tab;$('faceTool').dataset.adjust=knobs?'yes':'no';
   scopeUI()
 }
 function apply(edit,customScope,merging=false){
   if(!canEdit())return;
   try{
    const use=customScope??scopes[scope];
    if(studio.open)studio.changeFace(edit,use,merging);else editor.changeFace(edit,use,merging);
    lastFace=seen='';latch();
   }catch(e){report(e.message)}
 }
 function choose(id){
   selectId=id;
   const these=slots(),k=A.owner(key());
   // An untouched set is exactly the native art, including hair overlap.
   apply(old=>A.choose(old,id===k&&scope!==2?null:id,these));
   marked()
 }
 function blink(){
   const k=A.blink(key());
   tab=1;side=0;selectId=k;knobs=search=false;shownGrid='';
   apply(old=>A.choose(old,k,[0,1]),'frame');reveal();
   if(withKeys()&&!studio.state.recording)report('Моргание · 1 кадр')
 }
 function present(){
   const v=face()?.v||A.blank().v;
   const n=slots().map(j=>v[j]);
   if(n.every(x=>x===0))return null;
   if(n.every(x=>x===-1))return -1;
   const used=n.filter(x=>x>0);
   return used.length&&used.every(x=>x===used[0])?used[0]-1:-2
 }
 function marked(){
   const chosen=present(),id=chosen==null?A.owner(key()):chosen;
   if(selectId!==id&&chosen!==-2)selectId=id;
   if(chosen===-2)selectId=null;
   const r=A.row(id);
   if(r){
    $('faceSource').textContent=(chosen==null?'Исходник · ':'')+meta(r);
    $('faceSource').title='Источник и PNG · '+name(r);
   }else{
    $('faceSource').textContent=chosen===-1?'Деталь скрыта':'Сборная мимика';
    $('faceSource').title='Источник каждой детали'
   }
   $('faceFav').disabled=!r;
   press('faceFav',favorites.has(id));
   $('faceFav').title=favorites.has(id)?'Из избранного':'В избранное';
   $('faceFav').setAttribute('aria-label',$('faceFav').title);
   $('faceUndo').disabled=phoneReset.disabled=!face();
   $('faceRevert').disabled=chosen==null;
   $('faceClear').disabled=chosen===-1;
   $('faceSource').disabled=false;
   for(const b of grid.querySelectorAll('[data-cut]')){
     const n=+b.dataset.cut;
     press(b,n===(chosen==null?-3:chosen));b.classList.toggle('star',favorites.has(n))
   }
   controls()
 }
 // Recycle gallery bitmaps outside the visible rows. Browsers on phones
 // otherwise keep thousands of backing stores when exploring all cutouts.
 const tiles=new WeakMap();
 function bitmap(pic,show){
   const rec=tiles.get(pic);if(!rec||rec.live===show)return;
   rec.live=show;
   pic.width=show?196:2;pic.height=show?rec.height:2;
   if(show)A.thumbnail(pic.getContext('2d'),rec.id,rec.set)
 }
 const observer=window.IntersectionObserver?new IntersectionObserver(events=>{
   for(const e of events)if(e.target.isConnected)bitmap(e.target,e.isIntersecting)
 },{root:grid,rootMargin:'220px 0px'}):null;
 function initTile(pic,id,set,full){
   const height=full?146:88;
   pic.style.aspectRatio='196 / '+height;
   tiles.set(pic,{id,set,height});
   if(observer){bitmap(pic,false);observer.observe(pic)}else bitmap(pic,true)
 }
 function card(r){
   const set=slots(),b=el('button','expression');
   b.dataset.cut=r.id;
   const n=name(r);b.title=n+' · '+meta(r);
   b.setAttribute('aria-label',b.title);
   b.onclick=()=>choose(r.id);
   const pic=el('canvas');
   initTile(pic,r.id,set,tab===0);
   b.append(pic);
   if(!tab){const s=el('span');s.textContent=n==='Подмигивание'?'Подмигнула':n;b.append(s)}
   if(r.tags.includes('more')||r.tags.includes('tiny')||!r.label){
     b.classList.add('partial');b.title+=' · из архива'
   }
   if(favorites.has(r.id))b.classList.add('star');
   b.oncontextmenu=e=>{e.preventDefault();details(r.id,set)};
   press(b,present()===r.id);return b;
 }
 function discover(){
   if(!active||knobs||!A.available)return;
   if(limit>=found.length)return;
   const count=min(limit+27,found.length);
   const frag=document.createDocumentFragment();
   while(limit<count)frag.append(card(found[limit++]));
   grid.append(frag);
   if(limit>=found.length&&filter==='top'){
     const b=btn('tiles','Все варианты',()=>{filter='all';$('faceCollection').value=filter;search=true;reveal();list(true)},'Весь архив');
     b.classList.add('moreCuts');grid.append(b)
   }
   if(grid.clientHeight&&grid.scrollHeight<=grid.clientHeight+10&&limit<found.length)requestAnimationFrame(discover)
 }
 function list(force=false){
   if(!active||!target()||knobs)return;
   const old=A.row(A.owner(key())),set=slots();
   const text=search?$('faceQuery').value.trim().toLowerCase().replaceAll('ё','е').replace(/^№\s*/,''):'';
   const stamp=[filter,text,tab,side,old.group,filter==='video'?old.source[0]:''].join('.');
   if(!force&&stamp===shownGrid)return;
   shownGrid=stamp;limit=0;observer?.disconnect();grid.replaceChildren();
   const matches=r=>{
    const complete=set.every(i=>!!r.parts[i]),any=set.some(i=>r.parts[i]);
    if(tab&&!complete)return false;
    if(!tab&&!any)return false;
    if(filter==='fav'&&!favorites.has(r.id))return false;
    if(filter==='video'&&r.source[0]!==old.source[0])return false;
    if(filter==='near'&&r.group!==old.group)return false;
    if(text){
      if(/^\d+$/.test(text))return +text===r.source[0];
      return [r.label||'',r.video,meta(r)].join(' ').toLowerCase().replaceAll('ё','е').includes(text)
    }
    if(filter==='top'){
      if(handpicked.includes(r.id))return true;
      return !!(r.label&&!r.tags.includes('more')&&!r.tags.includes('tiny')&&(tab||r.parts[0]&&r.parts[1]&&r.parts[2]))
    }
    return true
   };
   function rank(r){
     if(filter!=='top'||text)return r.source[0]*2000+r.id;
     const j=handpicked.indexOf(r.id);
     if(j>=0)return j;
     return 150+(r.group===old.group?0:80)-min(50,r.unit*.25)+r.id*.0001;
   }
   found=A.deck.items.filter(matches).sort((a,b)=>rank(a)-rank(b));
   $('faceLabel').textContent=filter==='fav'?'Избранное':filter==='top'&&!text?'Подборка':filter==='all'?'Архив · '+found.length:'Найдено · '+found.length;
   if(!found.length){
     const empty=el('p','noMatch');empty.textContent=filter==='fav'?'Нажмите звезду у выбранной вырезки, чтобы сохранить её здесь.':'Ничего не найдено. Попробуйте другой фильтр.';
     grid.append(empty)
   }
   if(tab&&filter==='top'&&!text){
    const reset=btn('reset','Исходная деталь',()=>choose(null),'Исходник'),hide=btn('erase','Убрать деталь',()=>choose(-1),'Скрыть');
    reset.dataset.cut='-3';hide.dataset.cut='-1';grid.append(reset,hide)
   }
   grid.scrollTop=0;discover();marked()
 }
 function adjustable(f,s=slots()){
   const own=A.row(A.owner(key()));
   return s.filter(j=>f?.v[j]>0||(!f?.v[j]&&own?.parts[j]))
 }
 function adjustableFace(f,s){
   const orig=s.filter(j=>!f?.v[j]);
   return orig.length?A.choose(f,A.owner(key()),orig):f
 }
 function controls(){
   const f=face(),s=adjustable(f),j=s.find(k=>f?.v[k]>0)??s[0];
   const v=f?.t?.[j]||[0,0,1,0,0],ok=j!=null;
   $('faceSliders').hidden=!ok;$('faceMirror').disabled=$('faceCenter').disabled=!ok;
   $('faceMessage').textContent=!ok?'Для этой части нет видимой вырезки. Выберите её в палитре.':'Перетащите вырезку на крупном плане или используйте ползунки.';
   press('faceMirror',!!v[4]);
   for(let k=0;k<edits.length;k++){
     const a=$('faceValue'+k),r=edits[k],n=round(v[k]*r[4]);
     if(!a.matches(':active'))a.value=n;
     a.nextElementSibling.textContent=n+r[5]
   }
 }
 function tune(field,x){
    const use=adjustable(face());
    if(!use.length)return;
    apply(f=>A.tune(adjustableFace(f,use),use,field,x),undefined,merged);
    merged=true;
 }
 function fixOffset(){
    const use=slots();
    apply(f=>{for(let i=0;i<5;i++)f=A.tune(f,use,i,i===2?1:0);return f})
 }
 // Work in the same eye-centred coordinates as the close-up renderer.
 // A tap selects a feature without editing a key. A drag is committed only
 // after the finger has travelled beyond the ordinary tap tolerance.
 function hitPart(e,f,flip){
   const a=target(),b=photo.getBoundingClientRect();
   if(!a||!b.width||scaleOnScreen<1)return null;
   const [l,r]=a.anchor,ox=(l[0]+r[0])/2,oy=(l[1]+r[1])/2;
   const x=flip*(e.clientX-b.left-b.width*.5)/scaleOnScreen;
   const y=(e.clientY-b.top-b.height*.54)/scaleOnScreen;
   const c=cos(a.angle),s=sin(a.angle);
   let best=Infinity,hit=null;
   for(let j=0;j<5;j++){
     const [tx,ty,z]=f?.t?.[j]||[0,0,1],p=a.anchor[j];
     const i=(p[0]-ox)/a.unit,k=(p[1]-oy)/a.unit;
     const u=x-(i*c+k*s+tx),v=y-(-i*s+k*c+ty);
     const radius=clamp(z,.88,1.65);
     const dx=u/max(16/scaleOnScreen,(j===2?.32:.37)*radius);
     const dy=v/max(14/scaleOnScreen,(j>2?.17:j===2?.23:.27)*radius);
     const d=dx*dx+dy*dy;
     if(d<=1&&d<best){hit=j;best=d}
   }
   return hit
 }
 function pointTo(j){
    if(j==null)return;
    tab=j===2?3:j<2?1:2;side=j===2?0:(j%3)+1;
    shownGrid='';selectId=null;lastFace='';reveal();latch(true)
 }
 function dragOver(e){
   if(!drag||drag.pid!==e.pointerId)return;
   const d=drag;
   if(!d.moved){
     if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<d.threshold)return;
     d.moved=true;
     if(!knobs)pointTo(d.hit)
   }
   if(!d.slot.length)return;
   const u=(e.clientX-d.x)*d.flip/d.unit,v=(e.clientY-d.y)/d.unit;
   apply(f=>{
     let result=adjustableFace(f,d.slot);
     for(const j of d.slot){
       const [x,y]=d.base[j]||[0,0];
       result=A.tune(result,[j],0,clamp(x+u,-.65,.65));
       result=A.tune(result,[j],1,clamp(y+v,-.65,.65))
     }
     return result
   },undefined,merged);
   merged=true
 }
 function actual(){
   if(!studio.open)return {rig:puppet,pose:editor.pose,flip:false,spec:puppet.spec};
   const a=person(),s=studio.draw.actor(a);
   studio.draw.apply(s,a);
   return {pose:a.pose,rig:s.rig,flip:a.flip,spec:s.spec}
 }
 let preview=null,scaleOnScreen=0;
 function head(picture,large=false){
   const anchor=target();if(!anchor||!canEdit())return;
   const {rig,flip,spec}=actual(),g=picture.getContext('2d');
   const [x,y,angle]=rig.point('head'),[nx,ny]=spec.points.neck;
   const [l,r]=anchor.anchor,sc=spec.cel?1:rig.scale;
   const mid=[(l[0]+r[0])/2,(l[1]+r[1])/2],ux=(mid[0]-nx)*sc,uy=(mid[1]-ny)*sc;
   const top=x+ux*cos(angle)-uy*sin(angle),left=y+ux*sin(angle)+uy*cos(angle);
   const w=picture.width,h=picture.height,k=min(w/(large?2.85:3.22),h/(large?2.24:3.1))/(anchor.unit*sc);
   if(large)scaleOnScreen=anchor.unit*sc*k*picture.clientWidth/w;
   g.save();g.clearRect(0,0,w,h);g.imageSmoothingQuality='high';
   g.translate(w*.5,h*(large?.54:.56));g.scale(k*(flip?-1:1),k);g.rotate(-angle-anchor.angle);g.translate(-top,-left);
   if(studio.open){
     const a=person();
     preview??=SceneDraw.create(studio.library);
     preview.paint(g,{...a,scale:1,angle:0,flip:false,x:0,y:0,opacity:1,tags:false},studio.state.sec+(studio.state.content.offset||0),{still:true,reset:true})
   }else renderSkin(g);
   g.restore()
 }
 function resize(){
   if(!zoomed||!active||!A.available)return;
   const o=$('faceClose'),w=max(1,o.clientWidth),h=max(1,o.clientHeight),d=min(2.5,devicePixelRatio||1,1650/max(w,h));
   photo.width=round(w*d);photo.height=round(h*d);
   imageStamp='';if(canEdit()&&target())head(photo,true)
 }
 function zoom(value){
   zoomed=!!(active&&value&&canEdit()&&target());
   $('faceClose').hidden=!zoomed;
   label('zoomFace',zoomed?'shrink':'zoom',zoomed?'Показать сцену':'Приблизить лицо');
   press('zoomFace',zoomed);
   imageStamp='';
   if(zoomed)requestAnimationFrame(resize)
 }
 function latch(force=false){
   if(!active||!A.available||!canEdit()||!target())return;
   const f=JSON.stringify(face()||null),a=person();
   const owner=key(),id=owner+(studio.open?a.id:'');
   const clock=[withKeys(),studio.state.recording,scope].join(':');
   if(force||seen!==id){
    seen=id;
    if(subject!==id){subject=id;selectId=null;imageStamp='';lastFace='';merged=false;drag=null;preview?.reset()}
    $('faceName').textContent=actorTitle();reveal();list()
   }
   if(force||f!==lastFace){
    lastFace=f;marked()
   }
   if(force||clock!==lastTime){lastTime=clock;scopeUI()}
   const s=[id,f,studio.open?studio.time:editor.revision,studio.open?JSON.stringify([a.flip,a.pose.angles,a.pose.pins]):''].join('/');
   if(s!==imageStamp){
     imageStamp=s;
     if(small.clientWidth)head(small);
     if(zoomed&&photo.clientWidth)head(photo,true)
   }
 }
 function block(txt,b,fn){
   const e=$('faceWait');e.hidden=false;$('faceReady').hidden=true;
   e.textContent=txt;if(b)e.append(btn('refresh',b,fn,b));
   $('zoomFace').hidden=true;zoom(false)
 }
 function tick(){
   if(!active||!A.available)return;
   const reason=!canEdit()?(!person()?'Укажите героя на сцене.':who()?.locked?'Слой закреплён.':who()?.visible===false?'Слой скрыт.':'Загрузка…'):!target()?'Для этого рисунка нет привязки лица.':'';
   if(reason){
    if(seen!==reason){
     seen=reason;
     if(who()?.locked)block(reason,'Открепить',()=>$('sLocked').click());
     else if(who()?.visible===false)block(reason,'Показать',()=>$('sVisible').click());
     else block(reason,person()?null:'Добавить героя',()=>$('sAdd').click())
    }
    return
   }
   if($('faceReady').hidden){$('faceWait').hidden=true;$('faceReady').hidden=false;$('zoomFace').hidden=false;latch(true)}
   if(status()&&zoomed)zoom(false);
   latch()
 }
 async function toggle(value,changed=false){
   const id=++stamp;
   active=value;$('faceTool').hidden=!value;$('zoomFace').hidden=!value;
   if(!value){zoom(false);knobs=false;drag=null;merged=false;return}
   if(changed||subject&&subject!==key()+(studio.open?person()?.id:'')){scope=side=tab=0;filter='top';$('faceCollection').value=filter;$('faceQuery').value='';knobs=search=false;seen=subject=shownGrid=''}
   if(!A.available)block('Загружаю вырезки…');
   try{
    await A.ready();if(!active||id!==stamp)return;
    seen=lastFace=imageStamp='';tick();
    if(canEdit()&&target()){
     $('zoomFace').hidden=false;reveal();list();zoom(U.phone.matches&&!status());latch(true);
     requestAnimationFrame(()=>{imageStamp='';latch(true)})
    }
   }catch(e){console.error(e);block('Не получилось загрузить палитру.','Повторить',()=>toggle(true))}
 }

 function details(id,which=slots()){
   const panel=$('faceDetails'),d=$('faceInfo'),f=face();
   panel.replaceChildren();
   function add(n,slots){
     const r=A.row(n);if(!r)return;
     const pic=A.original(n,slots);if(!pic)return;
     const l=el('div','detailPic'),h=el('h3'),p=el('p');
     h.textContent=name(r);p.textContent=meta(r)+' · кадр '+r.source[1]+' · '+pic.width+' × '+pic.height;
     const file='Cova-Mira_'+pad(r.source[0])+'_'+r.source[1]+'_'+n+'_'+slots.join('')+'.png';
     const bar=el('div','pairs'),mark=btn('fav','В избранное',()=>{star(n);press(mark,favorites.has(n))});
     press(mark,favorites.has(n));bar.append(mark,btn('save','Скачать вырезку в PNG',async()=>{try{saveAs(URL.createObjectURL(await A.png(n,slots)),file)}catch(e){p.textContent='Не удалось сохранить PNG. '+e.message}},'PNG'));
     if(r.id!==A.owner(key())||slots.length<5){
        const use=btn('check','Выбрать вырезку',()=>{d.close();apply(old=>A.choose(old,n,slots))},'Выбрать');
        use.classList.add('act');bar.append(use)
     }
     l.append(pic);panel.append(h,p,l,bar)
   }
   if(id>=0)add(id,which);
   else{
     const set=new Map();
     for(const j of which){
       let k=f?.v[j]||0;if(k<0)continue;
       const n=k?k-1:A.owner(key());
       if(!set.has(n))set.set(n,[]);
       set.get(n).push(j)
     }
     for(const [n,parts]of set)add(n,parts)
   }
   if(!panel.childElementCount)add(A.owner(key()),A.all);
   const p=el('p');p.textContent='Пиксели из исходного кадра. Скрытые за волосами части могут быть обрезаны. Нумерация кадров начинается с нуля.';panel.append(p);
   d.showModal();d.scrollTop=0
 }
 groups.forEach(([path,name],i)=>$('faceTabs').append(btn(path,name,()=>setTab(i),name,'faceTab'+i)));
 ['Оба','Лев.','Прав.'].forEach((name,i)=>{
   const b=el('button');b.textContent=name;b.title=['Обе стороны','Слева на исходном кадре','Справа на исходном кадре'][i];b.id='faceSide'+i;
   b.onclick=()=>{side=i;shownGrid='';selectId=null;reveal();latch(true)};$('faceSides').append(b)
 });
 label('faceUndo','reset','Вернуть исходное лицо').onclick=()=>{selectId=null;apply(()=>undefined)};
 label('faceSearch','search','Поиск и фильтры').onclick=()=>{
    if(knobs){knobs=false;search=true}else search=!search;
    if(!search){$('faceQuery').value='';filter='top';$('faceCollection').value=filter}
    reveal();list(true)
 };
 label('faceTune','tune','Размер, наклон и положение').onclick=()=>{knobs=!knobs;reveal();if(knobs){zoom(true);controls()}else list()};
 label('faceFav','fav','В избранное').onclick=()=>{const n=present();star(n==null?A.owner(key()):n)};
 label('faceRewind','blink','Моргание на один кадр','Моргнуть').onclick=blink;
 label('faceOne','one','Только на один кадр').onclick=()=>chooseScope(scope===1?0:1);
 $('faceScope').onclick=()=>U.dialog('Когда менять мимику',preset.map(([ic,short,tip],i)=>[ic,tip,()=>chooseScope(i),['С выбранного места до следующего ключа.','Через один кадр вернётся прежнее выражение.','Для этого героя в каждом незакреплённом ключе.'][i]]));
 label('faceMirror','mirror','Отразить').onclick=()=>{const idx=slots().find(i=>face()?.v[i]>0);merged=false;tune(4,face()?.t?.[idx]?.[4]?0:1);merged=false};
 label('faceClear','erase','Убрать деталь').onclick=()=>choose(-1);
 label('faceRevert','reset','Вернуть исходную деталь').onclick=()=>choose(null);
 label('faceCenter','fit','Сбросить настройки размещения').onclick=fixOffset;
 $('faceSource').onclick=()=>details(-2);
 function switchFilter(k){
    filter=k;$('faceCollection').value=k;
    if(!search||k==='fav')$('faceQuery').value='';
    knobs=false;search=true;reveal();list(true)
 }
 $('faceLabel').onclick=()=>U.dialog('Вырезки',Array.from($('faceCollection').options,(a,i)=>[['smile','actor','film','fav','tiles'][i],a.textContent,()=>switchFilter(a.value),['Часто используемые выражения','Похожие образы из всех роликов','Из ролика выбранного героя','Отмеченные звёздочкой','Все варианты, в том числе частично закрытые'][i]]));
 $('faceCollection').onchange=e=>{filter=e.target.value;list(true)};
 $('faceQuery').oninput=()=>list(true);
 $('faceAvatar').onclick=$('zoomFace').onclick=()=>zoom(!zoomed);
 edits.forEach(([name,lo,hi,step,factor,suffix],j)=>{
    const row=el('label'),a=el('input','','faceValue'+j),n=el('span');n.textContent=name;
    a.type='range';a.min=lo;a.max=hi;a.step=step;a.setAttribute('aria-label',name);
    a.oninput=()=>tune(j,+a.value/factor);a.onchange=a.onpointerdown=a.onblur=()=>merged=false;
    row.append(n,a,el('output'));$('faceSliders').append(row)
 });
 grid.addEventListener('scroll',()=>{if(grid.scrollHeight-grid.scrollTop-grid.clientHeight<300)discover()},{passive:true});
 photo.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||!canEdit()||!target()||status())return;
   const f=face(),flip=actual().flip?-1:1;
   const hit=knobs?null:hitPart(e,f,flip);
   const group=hit==null?slots():[hit];
   merged=false;
   drag={pid:e.pointerId,x:e.clientX,y:e.clientY,slot:adjustable(f,group),hit,
     threshold:e.pointerType==='touch'?6:3,moved:false,
     unit:max(1,scaleOnScreen),flip,base:structuredClone(f?.t||{})};
   photo.setPointerCapture(e.pointerId)
 };
 photo.onpointermove=dragOver;
 photo.onpointerup=e=>{
    if(!drag||drag.pid!==e.pointerId)return;
    if(!drag.moved&&!knobs)pointTo(drag.hit);
    drag=null;merged=false
 };
 photo.onpointercancel=photo.onlostpointercapture=e=>{
    if(drag?.pid===e.pointerId){drag=null;merged=false}
 };
 if(window.ResizeObserver)new ResizeObserver(resize).observe($('faceClose'));
 return {toggle,resize,tick,choose,setTab,zoom,details,get zoomed(){return zoomed},get scope(){return scopes[scope]}};
})();

;
startEditor()