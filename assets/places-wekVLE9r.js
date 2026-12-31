import{aG as Gt,aH as Pr,as as zt,a4 as Oa,h as Ze,aI as Lr,aJ as it,aK as qe,X as xt,aL as Mi,M as rn,aM as wr,aN as Ba,aO as xi,W as Wt,aP as at,L as Mn,H as qt,r as Tt,ad as At,aQ as xn,V as ze,aR as Dr,aS as Ga,e as wt,l as on,aT as an,aU as jn,v as pt,ag as yt,ao as si,ac as Ti,aV as Ur,aW as Nr,aX as _n,aY as Ir,aZ as yr,a_ as Fr,a$ as Or,b0 as Br,b1 as Gr,b2 as Hr,b3 as Vr,b4 as Wr,b5 as kr,b6 as zr,b7 as Xr,b8 as qr,b9 as Yr,ba as Kr,bb as $r,o as ei,af as Ha,bc as Zr,bd as Ri,be as kn,bf as Dt,bg as Qr,bh as Jr,bi as Va,bj as jr,bk as Wa,bl as eo,bm as ka,bn as to,bo as no,bp as io,c as St,B as sn,i as In,aw as Pn,bq as ao,br as vn,bs as ln,a7 as Tn,bt as Ht,bu as cn,bv as za,a8 as jt,F as fn,bw as ro,O as oo,bx as Kt,by as dn,bz as $e,bA as so,K as zn,bB as lo,bC as Xn,bD as $t,bE as co,ae as fo,bF as ti,bG as un,bH as en,bI as Xa,ar as tn,bJ as Ve,bK as uo,bL as qa,bM as Ya,bN as Ka,bO as yn,bP as $a,bQ as Za,bR as po,bS as ho,bT as mo,bU as _o,bV as go,bW as vo,bX as So,bY as Eo,bZ as Ai,b_ as Mo,b$ as Ln,c0 as xo,c1 as bi,c2 as Ci,Y as Pi,c3 as To,c4 as Li,c5 as Ro,P as nn,c6 as Qa,c7 as Ja,N as ja,c8 as Ao,c9 as bo,ca as Co,cb as Po,cc as er,cd as Lo,ce as wo,ai as Do,cf as qn,cg as Yn,ch as Kn,ci as $n,cj as wi,ck as Di,cl as Ui,cm as Ni,cn as Ii,co as yi,cp as Fi,cq as Oi,cr as Bi,cs as ni,ct as Gi,cu as Hi,cv as Vi,cw as Wi,cx as ki,cy as zi,cz as Xi,cA as qi,cB as Yi,cC as Ki,cD as $i,cE as Zi,cF as Qi,cG as Ji,cH as ji,cI as ea,cJ as ta,cK as na,cL as ia,cM as aa,cN as ii,cO as ra,cP as tr,cQ as oa,cR as nr,cS as Uo,cT as No,cU as sa,cV as Mt,cW as Io,cX as ir,cY as ar,cZ as rr,av as or,c_ as sr,c$ as lr,d0 as cr,d1 as wn,d2 as Dn,d3 as yo,d4 as Fo,d5 as Oo,d6 as Bo,ah as Go,y as Ho,d7 as Vo,d8 as Wo,d9 as ko,p as la,n as ca,a3 as zo,C as Un,aq as fa,w as ai,b as kt,al as Xo,a as qo,s as Yo,g as da,f as ua,G as Ko,da as $o,a1 as Zo,S as pa,E as ha,x as Fn}from"./index-Utbpuoj_.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fr(){let e=null,n=!1,t=null,i=null;function r(c,d){i=e.requestAnimationFrame(r),t(c,d)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(c){t=c},setContext:function(c){e=c}}}function Qo(e){const n=new WeakMap;function t(m,C){const A=m.array,w=m.usage,_=A.byteLength,M=e.createBuffer();e.bindBuffer(C,M),e.bufferData(C,A,w),m.onUploadCallback();let S;if(A instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)S=e.HALF_FLOAT;else if(A instanceof Uint16Array)S=e.UNSIGNED_SHORT;else if(A instanceof Int16Array)S=e.SHORT;else if(A instanceof Uint32Array)S=e.UNSIGNED_INT;else if(A instanceof Int32Array)S=e.INT;else if(A instanceof Int8Array)S=e.BYTE;else if(A instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:M,type:S,bytesPerElement:A.BYTES_PER_ELEMENT,version:m.version,size:_}}function i(m,C,A){const w=C.array,_=C.updateRanges;if(e.bindBuffer(A,m),_.length===0)e.bufferSubData(A,0,w);else{_.sort(r);let M=0;for(let S=1;S<_.length;S++){const N=_[M],u=_[S];u.start<=N.start+N.count+1?N.count=Math.max(N.count,u.start+u.count-N.start):(++M,_[M]=u)}_.length=M+1;for(let S=0,N=_.length;S<N;S++){const u=_[S];e.bufferSubData(A,u.start*w.BYTES_PER_ELEMENT,w,u.start,u.count)}C.clearUpdateRanges()}C.onUploadCallback()}function r(m,C){return m.start-C.start}function c(m){return m.isInterleavedBufferAttribute&&(m=m.data),n.get(m)}function d(m){m.isInterleavedBufferAttribute&&(m=m.data);const C=n.get(m);C&&(e.deleteBuffer(C.buffer),n.delete(m))}function T(m,C){if(m.isInterleavedBufferAttribute&&(m=m.data),m.isGLBufferAttribute){const w=n.get(m);(!w||w.version<m.version)&&n.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}const A=n.get(m);if(A===void 0)n.set(m,t(m,C));else if(A.version<m.version){if(A.size!==m.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(A.buffer,m,C),A.version=m.version}}return{get:c,remove:d,update:T}}var Jo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jo=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,es=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ts=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ns=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,is=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,as=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,rs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,os=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ss=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ls=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fs=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ds=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,us=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ps=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,hs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ms=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_s=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ss=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Es=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ms=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xs=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ts=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,As=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bs=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cs="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ps=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ls=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ws=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ds=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Us=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ns=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Is=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ys=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Os=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bs=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gs=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vs=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ws=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ks=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zs=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xs=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ys=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ks=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$s=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Zs=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qs=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Js=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,js=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,el=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,il=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,al=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ol=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sl=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ll=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dl=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ul=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pl=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ml=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_l=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,El=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ml=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Al=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bl=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Cl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ll=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ul=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Il=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Fl=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ol=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bl=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hl=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zl=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xl=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ql=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$l=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ql=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jl=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ec=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ic=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ac=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rc=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,oc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,sc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cc=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fc=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,uc=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pc=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mc=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_c=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gc=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vc=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sc=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ec=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mc=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xc=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tc=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rc=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ac=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cc=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pc=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lc=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ie={alphahash_fragment:Jo,alphahash_pars_fragment:jo,alphamap_fragment:es,alphamap_pars_fragment:ts,alphatest_fragment:ns,alphatest_pars_fragment:is,aomap_fragment:as,aomap_pars_fragment:rs,batching_pars_vertex:os,batching_vertex:ss,begin_vertex:ls,beginnormal_vertex:cs,bsdfs:fs,iridescence_fragment:ds,bumpmap_pars_fragment:us,clipping_planes_fragment:ps,clipping_planes_pars_fragment:hs,clipping_planes_pars_vertex:ms,clipping_planes_vertex:_s,color_fragment:gs,color_pars_fragment:vs,color_pars_vertex:Ss,color_vertex:Es,common:Ms,defaultnormal_vertex:xs,displacementmap_pars_vertex:Ts,displacementmap_vertex:Rs,emissivemap_fragment:As,emissivemap_pars_fragment:bs,colorspace_fragment:Cs,colorspace_pars_fragment:Ps,envmap_fragment:Ls,envmap_common_pars_fragment:ws,envmap_pars_fragment:Ds,envmap_pars_vertex:Us,envmap_physical_pars_fragment:ks,envmap_vertex:Ns,fog_vertex:Is,fog_pars_vertex:ys,fog_fragment:Fs,fog_pars_fragment:Os,gradientmap_pars_fragment:Bs,lightmap_pars_fragment:Gs,lights_lambert_fragment:Hs,lights_lambert_pars_fragment:Vs,lights_pars_begin:Ws,lights_toon_fragment:zs,lights_toon_pars_fragment:Xs,lights_phong_fragment:qs,lights_phong_pars_fragment:Ys,lights_physical_fragment:Ks,lights_physical_pars_fragment:$s,lights_fragment_begin:Zs,lights_fragment_maps:Qs,lights_fragment_end:Js,lightprobes_pars_fragment:js,logdepthbuf_fragment:el,logdepthbuf_pars_fragment:tl,logdepthbuf_pars_vertex:nl,logdepthbuf_vertex:il,map_fragment:al,map_pars_fragment:rl,map_particle_fragment:ol,map_particle_pars_fragment:sl,metalnessmap_fragment:ll,metalnessmap_pars_fragment:cl,morphinstance_vertex:fl,morphcolor_vertex:dl,morphnormal_vertex:ul,morphtarget_pars_vertex:pl,morphtarget_vertex:hl,normal_fragment_begin:ml,normal_fragment_maps:_l,normal_pars_fragment:gl,normal_pars_vertex:vl,normal_vertex:Sl,normalmap_pars_fragment:El,clearcoat_normal_fragment_begin:Ml,clearcoat_normal_fragment_maps:xl,clearcoat_pars_fragment:Tl,iridescence_pars_fragment:Rl,opaque_fragment:Al,packing:bl,premultiplied_alpha_fragment:Cl,project_vertex:Pl,dithering_fragment:Ll,dithering_pars_fragment:wl,roughnessmap_fragment:Dl,roughnessmap_pars_fragment:Ul,shadowmap_pars_fragment:Nl,shadowmap_pars_vertex:Il,shadowmap_vertex:yl,shadowmask_pars_fragment:Fl,skinbase_vertex:Ol,skinning_pars_vertex:Bl,skinning_vertex:Gl,skinnormal_vertex:Hl,specularmap_fragment:Vl,specularmap_pars_fragment:Wl,tonemapping_fragment:kl,tonemapping_pars_fragment:zl,transmission_fragment:Xl,transmission_pars_fragment:ql,uv_pars_fragment:Yl,uv_pars_vertex:Kl,uv_vertex:$l,worldpos_vertex:Zl,background_vert:Ql,background_frag:Jl,backgroundCube_vert:jl,backgroundCube_frag:ec,cube_vert:tc,cube_frag:nc,depth_vert:ic,depth_frag:ac,distance_vert:rc,distance_frag:oc,equirect_vert:sc,equirect_frag:lc,linedashed_vert:cc,linedashed_frag:fc,meshbasic_vert:dc,meshbasic_frag:uc,meshlambert_vert:pc,meshlambert_frag:hc,meshmatcap_vert:mc,meshmatcap_frag:_c,meshnormal_vert:gc,meshnormal_frag:vc,meshphong_vert:Sc,meshphong_frag:Ec,meshphysical_vert:Mc,meshphysical_frag:xc,meshtoon_vert:Tc,meshtoon_frag:Rc,points_vert:Ac,points_frag:bc,shadow_vert:Cc,shadow_frag:Pc,sprite_vert:Lc,sprite_frag:wc};class li extends Wt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new Ga(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wt(5,5,5),c=new on({name:"CubemapFromEquirect",uniforms:jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:At,blending:an});c.uniforms.tEquirect.value=t;const d=new pt(r,c),T=t.minFilter;return t.minFilter===Mn&&(t.minFilter=yt),new si(1,10,this).update(n,d),t.minFilter=T,d.geometry.dispose(),d.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const c=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(t,i,r);n.setRenderTarget(c)}}class dr{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new si(1,10,null),this._boxMesh=new pt(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===un||n.mapping===en?(this._cubemapMaterial===null&&(this._cubemapMaterial=_a(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ma(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){const r=this._boxMesh,c=this._cubeCamera;r.material=i,c.renderTarget=n,c.activeMipmapLevel=t;const d=n.width>>t;n.viewport.set(0,0,d,d),c.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_a(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ma(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function On(e,n,t){return new li(e,{minFilter:Mn,generateMipmaps:n,type:qt,colorSpace:ja,depthBuffer:t})}function pn(e,n,t){return new on({name:e,uniforms:n,vertexShader:Ie.cube_vert,fragmentShader:t,side:At,blending:an,depthTest:!1,depthWrite:!1})}function ma(e){return pn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _a(e){return pn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Dc=256,ga=256,Uc=512;class Nc{constructor(n){this._cubeMapGenerator=new dr(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){const r=t*9-1,c=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,d=Math.min(Math.max(ti(6/c),16),Dc),T=Math.min(2*d,ga),m=2/T,C=2/d,A=Math.max(Math.sqrt(Math.max(c*c-C*C/3-m*m/6,0)),.25*C);i!==null&&i.width!==d&&(i.dispose(),i=null),i===null&&(i=On(d,!1,!1),i.texture.minFilter=yt);const w=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=Ic());const _=this._blurMaterial.uniforms;return _.envMap.value=w.texture,_.falloff.value=-.5/(A*A),_.level.value=Math.log2(w.width/T),_.sourceSize.value=T,_.radius.value=d>16?Math.ceil(4*A/m):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){const t=n.image,r=n.mapping===un||n.mapping===en?t[0].width||t[0].image.width:t.width/8,c=Math.min(Math.max(ti(r),ga),Uc);return this._sourceTarget!==null&&this._sourceTarget.width!==c&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=On(c,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}}function Ic(){return pn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ue={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Bt={basic:{uniforms:Mt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Mt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Mt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Mt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Mt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Mt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Mt([ue.points,ue.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Mt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Mt([ue.common,ue.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Mt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Mt([ue.sprite,ue.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Mt([ue.common,ue.displacementmap,{referencePosition:{value:new ze},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Mt([ue.lights,ue.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Bt.physical={uniforms:Mt([Bt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const bn={r:0,b:0,g:0},yc=new rn,ur=new Ve;ur.set(-1,0,0,0,1,0,0,0,1);function Fc(e,n,t,i,r,c){const d=new Ze(0);let T=r===!0?0:1,m,C,A=null,w=0,_=null,M=new WeakMap,S=null;function N(F){let s=F.isScene===!0?F.background:null;if(s&&s.isTexture){const a=s.mapping;(a===un||a===en||a===wn||a===Dn)&&F.backgroundBlurriness>0&&s.isPMREMTexture===!1?s=u(F):s=n.get(s)}return s}function u(F){const s=F.background;let a=M.get(F);a===void 0&&(a={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){a.texture.removeEventListener("dispose",a.onTextureDispose),a.texture=null,a.renderTarget.dispose(),a.renderTarget=null}},M.set(F,a));const p=F.backgroundBlurriness;if(a.texture!==s||a.version!==s.pmremVersion||a.blurriness!==p){const P=s.image;if(!(P&&(s.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;S===null&&(S=new Nc(e)),a.renderTarget=S.fromTexture(s,p,a.renderTarget),a.texture!==s&&(a.texture!==null&&a.texture.removeEventListener("dispose",a.onTextureDispose),s.addEventListener("dispose",a.onTextureDispose),a.texture=s),a.version=s.pmremVersion,a.blurriness=p}return a.renderTarget.texture}function f(F){let s=!1;const a=N(F);a===null?W(d,T):a&&a.isColor&&(W(a,1),s=!0);const p=e.xr.getEnvironmentBlendMode();p==="additive"?t.buffers.color.setClear(0,0,0,1,c):p==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,c),(e.autoClear||s)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function R(F,s){const a=N(s);a&&a.isCubeTexture?(C===void 0&&(C=new pt(new wt(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:jn(Bt.backgroundCube.uniforms),vertexShader:Bt.backgroundCube.vertexShader,fragmentShader:Bt.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),C.geometry.deleteAttribute("normal"),C.geometry.deleteAttribute("uv"),C.onBeforeRender=function(p,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(C.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(C)),C.material.uniforms.envMap.value=a,C.material.uniforms.backgroundBlurriness.value=s.backgroundBlurriness,C.material.uniforms.backgroundIntensity.value=s.backgroundIntensity,C.material.uniforms.backgroundRotation.value.setFromMatrix4(yc.makeRotationFromEuler(s.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&C.material.uniforms.backgroundRotation.value.premultiply(ur),C.material.toneMapped=at.getTransfer(a.colorSpace)!==$e,(A!==a||w!==a.version||_!==e.toneMapping)&&(C.material.needsUpdate=!0,A=a,w=a.version,_=e.toneMapping),C.layers.enableAll(),F.unshift(C,C.geometry,C.material,0,0,null)):a&&a.isTexture&&(m===void 0&&(m=new pt(new nn(2,2),new on({name:"BackgroundMaterial",uniforms:jn(Bt.background.uniforms),vertexShader:Bt.background.vertexShader,fragmentShader:Bt.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(m)),m.material.uniforms.t2D.value=a,m.material.uniforms.backgroundIntensity.value=s.backgroundIntensity,m.material.toneMapped=at.getTransfer(a.colorSpace)!==$e,a.matrixAutoUpdate===!0&&a.updateMatrix(),m.material.uniforms.uvTransform.value.copy(a.matrix),(A!==a||w!==a.version||_!==e.toneMapping)&&(m.material.needsUpdate=!0,A=a,w=a.version,_=e.toneMapping),m.layers.enableAll(),F.unshift(m,m.geometry,m.material,0,0,null))}function W(F,s){F.getRGB(bn,Qa(e)),t.buffers.color.setClear(bn.r,bn.g,bn.b,s,c)}function U(){C!==void 0&&(C.geometry.dispose(),C.material.dispose(),C=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),M=new WeakMap,S!==null&&(S.dispose(),S=null)}return{getClearColor:function(){return d},setClearColor:function(F,s=1){d.set(F),T=s,W(d,T)},getClearAlpha:function(){return T},setClearAlpha:function(F){T=F,W(d,T)},render:f,addToRenderList:R,dispose:U}}function Oc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=_(null);let c=r,d=!1;function T(b,O,g,D,k){let H=!1;const B=w(b,D,g,O);c!==B&&(c=B,C(c.object)),H=M(b,D,g,k),H&&S(b,D,g,k),k!==null&&n.update(k,e.ELEMENT_ARRAY_BUFFER),(H||d)&&(d=!1,U(b,O,g,D),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(k).buffer))}function m(){return e.createVertexArray()}function C(b){return e.bindVertexArray(b)}function A(b){return e.deleteVertexArray(b)}function w(b,O,g,D){const k=D.wireframe===!0;let H=i[O.id];H===void 0&&(H={},i[O.id]=H);const B=b.isInstancedMesh===!0?b.id:0;let Z=H[B];Z===void 0&&(Z={},H[B]=Z);let Y=Z[g.id];Y===void 0&&(Y={},Z[g.id]=Y);let ee=Y[k];return ee===void 0&&(ee=_(m()),Y[k]=ee),ee}function _(b){const O=[],g=[],D=[];for(let k=0;k<t;k++)O[k]=0,g[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:g,attributeDivisors:D,object:b,attributes:{},index:null}}function M(b,O,g,D){const k=c.attributes,H=O.attributes;let B=0;const Z=g.getAttributes();for(const Y in Z)if(Z[Y].location>=0){const _e=k[Y];let Me=H[Y];if(Me===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor)),_e===void 0||_e.attribute!==Me||Me&&_e.data!==Me.data)return!0;B++}return c.attributesNum!==B||c.index!==D}function S(b,O,g,D){const k={},H=O.attributes;let B=0;const Z=g.getAttributes();for(const Y in Z)if(Z[Y].location>=0){let _e=H[Y];_e===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor));const Me={};Me.attribute=_e,_e&&_e.data&&(Me.data=_e.data),k[Y]=Me,B++}c.attributes=k,c.attributesNum=B,c.index=D}function N(){const b=c.newAttributes;for(let O=0,g=b.length;O<g;O++)b[O]=0}function u(b){f(b,0)}function f(b,O){const g=c.newAttributes,D=c.enabledAttributes,k=c.attributeDivisors;g[b]=1,D[b]===0&&(e.enableVertexAttribArray(b),D[b]=1),k[b]!==O&&(e.vertexAttribDivisor(b,O),k[b]=O)}function R(){const b=c.newAttributes,O=c.enabledAttributes;for(let g=0,D=O.length;g<D;g++)O[g]!==b[g]&&(e.disableVertexAttribArray(g),O[g]=0)}function W(b,O,g,D,k,H,B){B===!0?e.vertexAttribIPointer(b,O,g,k,H):e.vertexAttribPointer(b,O,g,D,k,H)}function U(b,O,g,D){N();const k=D.attributes,H=g.getAttributes(),B=O.defaultAttributeValues;for(const Z in H){const Y=H[Z];if(Y.location>=0){let ee=k[Z];if(ee===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){const _e=ee.normalized,Me=ee.itemSize,ye=n.get(ee);if(ye===void 0)continue;const K=ye.buffer,ce=ye.type,ge=ye.bytesPerElement,Ae=ce===e.INT||ce===e.UNSIGNED_INT||ee.gpuType===er;if(ee.isInterleavedBufferAttribute){const he=ee.data,Fe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,ht=ee.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ce=0;Ce<Y.locationSize;Ce++)f(Y.location+Ce,he.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ce=0;Ce<Y.locationSize;Ce++)u(Y.location+Ce);e.bindBuffer(e.ARRAY_BUFFER,K);for(let Ce=0;Ce<Y.locationSize;Ce++)W(Y.location+Ce,Me/Y.locationSize,ce,_e,Fe*ge,(ht+Me/Y.locationSize*Ce)*ge,Ae)}else{if(ee.isInstancedBufferAttribute){for(let he=0;he<Y.locationSize;he++)f(Y.location+he,ee.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<Y.locationSize;he++)u(Y.location+he);e.bindBuffer(e.ARRAY_BUFFER,K);for(let he=0;he<Y.locationSize;he++)W(Y.location+he,Me/Y.locationSize,ce,_e,Me*ge,Me/Y.locationSize*he*ge,Ae)}}else if(B!==void 0){const _e=B[Z];if(_e!==void 0)switch(_e.length){case 2:e.vertexAttrib2fv(Y.location,_e);break;case 3:e.vertexAttrib3fv(Y.location,_e);break;case 4:e.vertexAttrib4fv(Y.location,_e);break;default:e.vertexAttrib1fv(Y.location,_e)}}}}R()}function F(){P();for(const b in i){const O=i[b];for(const g in O){const D=O[g];for(const k in D){const H=D[k];for(const B in H)A(H[B].object),delete H[B];delete D[k]}}delete i[b]}}function s(b){if(i[b.id]===void 0)return;const O=i[b.id];for(const g in O){const D=O[g];for(const k in D){const H=D[k];for(const B in H)A(H[B].object),delete H[B];delete D[k]}}delete i[b.id]}function a(b){for(const O in i){const g=i[O];for(const D in g){const k=g[D];if(k[b.id]===void 0)continue;const H=k[b.id];for(const B in H)A(H[B].object),delete H[B];delete k[b.id]}}}function p(b){for(const O in i){const g=i[O],D=b.isInstancedMesh===!0?b.id:0,k=g[D];if(k!==void 0){for(const H in k){const B=k[H];for(const Z in B)A(B[Z].object),delete B[Z];delete k[H]}delete g[D],Object.keys(g).length===0&&delete i[O]}}}function P(){E(),d=!0,c!==r&&(c=r,C(c.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:T,reset:P,resetDefaultState:E,dispose:F,releaseStatesOfGeometry:s,releaseStatesOfObject:p,releaseStatesOfProgram:a,initAttributes:N,enableAttribute:u,disableUnusedAttributes:R}}function Bc(e,n,t){let i;function r(m){i=m}function c(m,C){e.drawArrays(i,m,C),t.update(C,i,1)}function d(m,C,A){A!==0&&(e.drawArraysInstanced(i,m,C,A),t.update(C,i,A))}function T(m,C,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,m,0,C,0,A);let _=0;for(let M=0;M<A;M++)_+=C[M];t.update(_,i,1)}this.setMode=r,this.render=c,this.renderInstances=d,this.renderMultiDraw=T}function Gc(e,n,t,i){let r;function c(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const a=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function d(a){return!(a!==$t&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function T(a){const p=a===qt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(a!==Gt&&a!==Ht&&!p&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function m(a){if(a==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";a="mediump"}return a==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let C=t.precision!==void 0?t.precision:"highp";const A=m(C);A!==C&&(qe("WebGLRenderer:",C,"not supported, using",A,"instead."),C=A);const w=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&w===!1;t.reversedDepthBuffer===!0&&w===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&w===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),W=e.getParameter(e.MAX_VARYING_VECTORS),U=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=e.getParameter(e.MAX_SAMPLES),s=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:T,precision:C,logarithmicDepthBuffer:_,reversedDepthBuffer:w,maxTextures:M,maxVertexTextures:S,maxTextureSize:N,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:R,maxVaryings:W,maxFragmentUniforms:U,maxSamples:F,samples:s}}function Hc(e){const n=this;let t=null,i=0,r=!1,c=!1;const d=new uo,T=new Ve,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(w,_){const M=w.length!==0||_||i!==0||r;return r=_,i=w.length,M},this.beginShadows=function(){c=!0,A(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(w,_){t=A(w,_,0)},this.setState=function(w,_,M){const S=w.clippingPlanes,N=w.clipIntersection,u=w.clipShadows,f=e.get(w);if(!r||S===null||S.length===0||c&&!u)c?A(null):C();else{const R=c?0:i,W=R*4;let U=f.clippingState||null;m.value=U,U=A(S,_,W,M);for(let F=0;F!==W;++F)U[F]=t[F];f.clippingState=U,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=R}};function C(){m.value!==t&&(m.value=t,m.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function A(w,_,M,S){const N=w!==null?w.length:0;let u=null;if(N!==0){if(u=m.value,S!==!0||u===null){const f=M+N*4,R=_.matrixWorldInverse;T.getNormalMatrix(R),(u===null||u.length<f)&&(u=new Float32Array(f));for(let W=0,U=M;W!==N;++W,U+=4)d.copy(w[W]).applyMatrix4(R,T),d.normal.toArray(u,U),u[U+3]=d.constant}m.value=u,m.needsUpdate=!0}return n.numPlanes=N,n.numIntersection=0,u}}const va=256,Vc=3,Wc=20,pr=256,hr=16,kc=3,zc=new ze,Xc=new Ze;class Bn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dr(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,c={}){const{size:d=256,position:T=zc}=c,m=this._renderer;this._setSize(d);const C=this._allocateTarget(),A=this._getSourceTarget(!0);t>0&&(A.texture.mipmapsAutoUpdate=!1);const w=m.autoClear,_=m.autoClearColor,M=m.autoClearDepth,S=m.autoClearStencil,N=n.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,N===null&&(n.background=m.getClearColor(Xc));const u=new si(i,r,A);return u.position.copy(T),u.update(m,n),m.autoClear=w,m.autoClearColor=_,m.autoClearDepth=M,m.autoClearStencil=S,n.background=N,t>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(C,t)),this._applyPMREM(C),C}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(va,ti(n))}_fromTexture(n,t){n.mapping===un||n.mapping===en?this._setSize(n.image.length===0?va:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=On(n,!1,!1),i=Math.log2(n)-Vc;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=On(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=qc(),this._integrationMaterial=Yc());const t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(t/hr);for(let d=0;d<=i;d++){const T=Bn.lodToRoughness(d,i);if(d>i-kc)c.roughness.value=T,this._cubeMapGenerator.render(n,d,this._integrationMaterial);else{const m=T>0?Math.log2(t)+.5*Math.log2(6/(pr*Math.pow(T,4)))+.5:0;r.roughness.value=T,r.lodBias.value=m,this._cubeMapGenerator.render(n,d,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Kc());const i=this._blurMaterial,r=i.uniforms,c=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=c.texture,this._cubeMapGenerator.render(n,0,i),r.envMap.value=n.texture,this._cubeMapGenerator.render(c,0,i)}}function qc(){return pn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pr}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Yc(){return pn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hr}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kc(){return pn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $c(e){let n=new WeakMap,t=new WeakMap,i=null;function r(_,M=!1){return _==null?null:M?d(_):c(_)}function c(_){if(_&&_.isTexture){const M=_.mapping;if(M===wn||M===Dn)if(n.has(_)){const S=n.get(_).texture;return T(S,_.mapping)}else{const S=_.image;if(S&&S.height>0){const N=new li(S.height);return N.fromEquirectangularTexture(e,_),n.set(_,N),_.addEventListener("dispose",C),T(N.texture,_.mapping)}else return null}}return _}function d(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const M=_.mapping,S=M===wn||M===Dn,N=M===un||M===en;if(S||N){let u=t.get(_);const f=u!==void 0?u.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==f)return i===null&&(i=new Bn(e)),u=S?i.fromEquirectangular(_,u):i.fromCubemap(_,u),u.texture.pmremVersion=_.pmremVersion,t.set(_,u),u.texture;if(u!==void 0)return u.texture;{const R=_.image;return S&&R&&R.height>0||N&&R&&m(R)?(i===null&&(i=new Bn(e)),u=S?i.fromEquirectangular(_):i.fromCubemap(_),u.texture.pmremVersion=_.pmremVersion,t.set(_,u),_.addEventListener("dispose",A),u.texture):null}}}return _}function T(_,M){return M===wn?_.mapping=un:M===Dn&&(_.mapping=en),_}function m(_){let M=0;const S=6;for(let N=0;N<S;N++)_[N]!==void 0&&M++;return M===S}function C(_){const M=_.target;M.removeEventListener("dispose",C);const S=n.get(M);S!==void 0&&(n.delete(M),S.dispose())}function A(_){const M=_.target;M.removeEventListener("dispose",A);const S=t.get(M);S!==void 0&&(t.delete(M),S.dispose())}function w(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:w}}function Zc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Xa("WebGLRenderer: "+i+" extension not supported."),r}}}function Qc(e,n,t,i){const r={},c=new WeakMap,d=new FinalizationRegistry(S=>delete r[S]);function T(S){m(S.target)}function m(S){S.index!==null&&n.remove(S.index);for(const u in S.attributes)n.remove(S.attributes[u]);S.removeEventListener("dispose",T),delete r[S.id],d.unregister(S);const N=c.get(S);N&&(n.remove(N),c.delete(S)),i.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function C(S,N){return r[N.id]!==void 0||(N.addEventListener("dispose",T),r[N.id]=new WeakRef(N),d.register(N,N.id,N),t.memory.geometries++),N}function A(S){const N=S.attributes;for(const u in N)n.update(N[u],e.ARRAY_BUFFER)}function w(S){const N=S.index,u=S.attributes.position;let f=0;if(u===void 0)return;const R=N!==null?N.count:u.count-1,W=u.count>=65535?Uo:No,U=new W(Math.ceil(R/3)*6,1),F=U.array;if(N!==null){const a=N.array;f=N.version;for(let p=0,P=0;p<R;p+=3){const E=a[p+0],b=a[p+1],O=a[p+2];F[P++]=E,F[P++]=b,F[P++]=b,F[P++]=O,F[P++]=O,F[P++]=E}}else{f=u.version;for(let a=0,p=0;a<R;a+=3){const P=a+0,E=a+1,b=a+2;F[p++]=P,F[p++]=E,F[p++]=E,F[p++]=b,F[p++]=b,F[p++]=P}}U.version=f;const s=c.get(S);s&&n.remove(s),c.set(S,U)}function _(S){const N=c.get(S);if(N){const u=S.index;u!==null&&N.version<u.version&&w(S)}else w(S);return c.get(S)}function M(){for(const S in r){const N=r[S].deref();N!==void 0&&m(N)}}return{get:C,update:A,getWireframeAttribute:_,dispose:M}}function Jc(e,n,t){let i;function r(w){i=w}let c,d;function T(w){c=w.type,d=w.bytesPerElement}function m(w,_){e.drawElements(i,_,c,w*d),t.update(_,i,1)}function C(w,_,M){M!==0&&(e.drawElementsInstanced(i,_,c,w*d,M),t.update(_,i,M))}function A(w,_,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,c,w,0,M);let N=0;for(let u=0;u<M;u++)N+=_[u];t.update(N,i,1)}this.setMode=r,this.setIndex=T,this.render=m,this.renderInstances=C,this.renderMultiDraw=A}function jc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(c,d,T){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=T*(c/3);break;case e.LINES:t.lines+=T*(c/2);break;case e.LINE_STRIP:t.lines+=T*(c-1);break;case e.LINE_LOOP:t.lines+=T*c;break;case e.POINTS:t.points+=T*c;break;default:it("WebGLInfo: Unknown draw mode:",d);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ef(e,n,t){const i=new WeakMap,r=new xt;function c(d,T,m){const C=d.morphTargetInfluences,A=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,w=A!==void 0?A.length:0;let _=i.get(T);if(_===void 0||_.count!==w){let P=function(){a.dispose(),i.delete(T),T.removeEventListener("dispose",P)};_!==void 0&&_.texture.dispose();const M=T.morphAttributes.position!==void 0,S=T.morphAttributes.normal!==void 0,N=T.morphAttributes.color!==void 0,u=T.morphAttributes.position||[],f=T.morphAttributes.normal||[],R=T.morphAttributes.color||[];let W=0;M===!0&&(W=1),S===!0&&(W=2),N===!0&&(W=3);let U=T.attributes.position.count*W,F=1;U>n.maxTextureSize&&(F=Math.ceil(U/n.maxTextureSize),U=n.maxTextureSize);const s=new Float32Array(U*F*4*w),a=new tr(s,U,F,w);a.type=Ht,a.needsUpdate=!0;const p=W*4;for(let E=0;E<w;E++){const b=u[E],O=f[E],g=R[E],D=U*F*4*E;for(let k=0;k<b.count;k++){const H=k*p;M===!0&&(r.fromBufferAttribute(b,k),s[D+H+0]=r.x,s[D+H+1]=r.y,s[D+H+2]=r.z,s[D+H+3]=0),S===!0&&(r.fromBufferAttribute(O,k),s[D+H+4]=r.x,s[D+H+5]=r.y,s[D+H+6]=r.z,s[D+H+7]=0),N===!0&&(r.fromBufferAttribute(g,k),s[D+H+8]=r.x,s[D+H+9]=r.y,s[D+H+10]=r.z,s[D+H+11]=g.itemSize===4?r.w:1)}}_={count:w,texture:a,size:new St(U,F)},i.set(T,_),T.addEventListener("dispose",P)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let M=0;for(let N=0;N<C.length;N++)M+=C[N];const S=T.morphTargetsRelative?1:1-M;m.getUniforms().setValue(e,"morphTargetBaseInfluence",S),m.getUniforms().setValue(e,"morphTargetInfluences",C)}m.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),m.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:c}}function tf(e,n,t,i,r){let c=new WeakMap;function d(C){const A=r.render.frame,w=C.geometry,_=n.get(C,w);if(c.get(_)!==A&&(n.update(_),c.set(_,A)),C.isInstancedMesh&&(C.hasEventListener("dispose",m)===!1&&C.addEventListener("dispose",m),c.get(C)!==A&&(t.update(C.instanceMatrix,e.ARRAY_BUFFER),C.instanceColor!==null&&t.update(C.instanceColor,e.ARRAY_BUFFER),c.set(C,A))),C.isSkinnedMesh){const M=C.skeleton;c.get(M)!==A&&(M.update(),c.set(M,A))}return _}function T(){c=new WeakMap}function m(C){const A=C.target;A.removeEventListener("dispose",m),i.releaseStatesOfObject(A),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:d,dispose:T}}const nf={[cr]:"LINEAR_TONE_MAPPING",[lr]:"REINHARD_TONE_MAPPING",[sr]:"CINEON_TONE_MAPPING",[or]:"ACES_FILMIC_TONE_MAPPING",[rr]:"AGX_TONE_MAPPING",[ar]:"NEUTRAL_TONE_MAPPING",[ir]:"CUSTOM_TONE_MAPPING"};function af(e,n,t,i,r,c){const d=new Wt(n,t,{type:e,depthBuffer:r,stencilBuffer:c,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let T=null,m=null,C=null;const A=new sn;A.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new fn([0,2,0,0,2,0],2));const w=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new pt(A,w),M=new oo(-1,1,1,-1,0,1);let S=null,N=null,u=!1,f,R=null,W=[],U=!1,F=performance.now();this.setSize=function(s,a){d.setSize(s,a),T!==null&&T.setSize(s,a),m!==null&&m.setSize(s,a);for(let p=0;p<W.length;p++){const P=W[p];P.setSize&&P.setSize(s,a)}},this.setEffects=function(s){W=s,U=W.length>0&&W[0].isRenderPass===!0;const a=d.width,p=d.height;W.length>0&&T===null&&(T=new Wt(a,p,{type:qt,depthBuffer:!1,stencilBuffer:!1}),m=new Wt(a,p,{type:qt,depthBuffer:!1,stencilBuffer:!1}));const P=r===!0&&W.some(E=>E.needsDepthTexture===!0);P!==(d.depthTexture!==null)&&(P===!0&&C===null&&(C=new Tn(a,p),c===!0&&(C.format=Kt,C.type=dn)),d.dispose(),d.depthTexture=P?C:null,d.resolveDepthBuffer=P,d.storeMultisampledDepthBuffer=P);for(let E=0;E<W.length;E++){const b=W[E];b.setSize&&b.setSize(a,p),P&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(C)}},this.begin=function(s,a){if(u||s.toneMapping===zt&&W.length===0)return!1;if(R=a,a!==null){const p=a.width,P=a.height;(d.width!==p||d.height!==P)&&this.setSize(p,P)}return U===!1&&s.setRenderTarget(d),f=s.toneMapping,s.toneMapping=zt,!0},this.hasRenderPass=function(){return U},this.end=function(s){s.toneMapping=f,u=!0;const a=performance.now(),p=(a-F)/1e3;F=a;let P=d,E=T;for(let b=0;b<W.length;b++){const O=W[b];O.enabled!==!1&&(O.render(s,E,P,p),O.needsSwap!==!1&&(P=E,E=E===T?m:T))}if(S!==s.outputColorSpace||N!==s.toneMapping){S=s.outputColorSpace,N=s.toneMapping,w.defines={},at.getTransfer(S)===$e&&(w.defines.SRGB_TRANSFER="");const b=nf[N];b&&(w.defines[b]=""),w.needsUpdate=!0}w.uniforms.tDiffuse.value=P.texture,s.setRenderTarget(R),s.render(_,M),R=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){d.dispose(),T!==null&&T.dispose(),m!==null&&m.dispose(),C!==null&&C.dispose(),A.dispose(),w.dispose()}}const mr=new Ho,_r=new Tn(1,1),gr=new za(1),vr=new tr,Sr=new Go,Er=new Ga,Sa=[],Ea=[],Ma=new Float32Array(16),xa=new Float32Array(9),Ta=new Float32Array(4);function hn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let c=Sa[r];if(c===void 0&&(c=new Float32Array(r),Sa[r]=c),n!==0){i.toArray(c,0);for(let d=1,T=0;d!==n;++d)T+=t,e[d].toArray(c,T)}return c}function ft(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function dt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Gn(e,n){let t=Ea[n];t===void 0&&(t=new Int32Array(n),Ea[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function rf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function of(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ft(t,n))return;e.uniform2fv(this.addr,n),dt(t,n)}}function sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ft(t,n))return;e.uniform3fv(this.addr,n),dt(t,n)}}function lf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ft(t,n))return;e.uniform4fv(this.addr,n),dt(t,n)}}function cf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ft(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),dt(t,n)}else{if(ft(t,i))return;Ta.set(i),e.uniformMatrix2fv(this.addr,!1,Ta),dt(t,i)}}function ff(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ft(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),dt(t,n)}else{if(ft(t,i))return;xa.set(i),e.uniformMatrix3fv(this.addr,!1,xa),dt(t,i)}}function df(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ft(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),dt(t,n)}else{if(ft(t,i))return;Ma.set(i),e.uniformMatrix4fv(this.addr,!1,Ma),dt(t,i)}}function uf(e,n){const t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function pf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ft(t,n))return;e.uniform2iv(this.addr,n),dt(t,n)}}function hf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ft(t,n))return;e.uniform3iv(this.addr,n),dt(t,n)}}function mf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ft(t,n))return;e.uniform4iv(this.addr,n),dt(t,n)}}function _f(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ft(t,n))return;e.uniform2uiv(this.addr,n),dt(t,n)}}function vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ft(t,n))return;e.uniform3uiv(this.addr,n),dt(t,n)}}function Sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ft(t,n))return;e.uniform4uiv(this.addr,n),dt(t,n)}}function Hn(e){return e.version===0&&(e.compareFunction=ka,e.needsUpdate=!0),e}function Ef(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let c;this.type===e.SAMPLER_2D_SHADOW?c=Hn(_r):c=mr,t.setTexture2D(n||c,r)}function Mf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Sr,r)}function xf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let c;this.type===e.SAMPLER_CUBE_SHADOW?c=Hn(gr):c=Er,t.setTextureCube(n||c,r)}function Tf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||vr,r)}function Rf(e){switch(e){case 5126:return rf;case 35664:return of;case 35665:return sf;case 35666:return lf;case 35674:return cf;case 35675:return ff;case 35676:return df;case 5124:case 35670:return uf;case 35667:case 35671:return pf;case 35668:case 35672:return hf;case 35669:case 35673:return mf;case 5125:return _f;case 36294:return gf;case 36295:return vf;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return Ef;case 35679:case 36299:case 36307:return Mf;case 35680:case 36300:case 36308:case 36293:return xf;case 36289:case 36303:case 36311:case 36292:return Tf}}function Af(e,n){e.uniform1fv(this.addr,n)}function bf(e,n){const t=hn(n,this.size,2);e.uniform2fv(this.addr,t)}function Cf(e,n){const t=hn(n,this.size,3);e.uniform3fv(this.addr,t)}function Pf(e,n){const t=hn(n,this.size,4);e.uniform4fv(this.addr,t)}function Lf(e,n){const t=hn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function wf(e,n){const t=hn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Df(e,n){const t=hn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Uf(e,n){e.uniform1iv(this.addr,n)}function Nf(e,n){e.uniform2iv(this.addr,n)}function If(e,n){e.uniform3iv(this.addr,n)}function yf(e,n){e.uniform4iv(this.addr,n)}function Ff(e,n){e.uniform1uiv(this.addr,n)}function Of(e,n){e.uniform2uiv(this.addr,n)}function Bf(e,n){e.uniform3uiv(this.addr,n)}function Gf(e,n){e.uniform4uiv(this.addr,n)}function Hf(e,n,t){const i=this.cache,r=n.length,c=Gn(t,r);ft(i,c)||(e.uniform1iv(this.addr,c),dt(i,c));let d;this.type===e.SAMPLER_2D_SHADOW?d=Hn(_r):d=mr;for(let T=0;T!==r;++T)t.setTexture2D(n[T]||d,c[T])}function Vf(e,n,t){const i=this.cache,r=n.length,c=Gn(t,r);ft(i,c)||(e.uniform1iv(this.addr,c),dt(i,c));for(let d=0;d!==r;++d)t.setTexture3D(n[d]||Sr,c[d])}function Wf(e,n,t){const i=this.cache,r=n.length,c=Gn(t,r);ft(i,c)||(e.uniform1iv(this.addr,c),dt(i,c));let d;this.type===e.SAMPLER_CUBE_SHADOW?d=Hn(gr):d=Er;for(let T=0;T!==r;++T)t.setTextureCube(n[T]||d,c[T])}function kf(e,n,t){const i=this.cache,r=n.length,c=Gn(t,r);ft(i,c)||(e.uniform1iv(this.addr,c),dt(i,c));for(let d=0;d!==r;++d)t.setTexture2DArray(n[d]||vr,c[d])}function zf(e){switch(e){case 5126:return Af;case 35664:return bf;case 35665:return Cf;case 35666:return Pf;case 35674:return Lf;case 35675:return wf;case 35676:return Df;case 5124:case 35670:return Uf;case 35667:case 35671:return Nf;case 35668:case 35672:return If;case 35669:case 35673:return yf;case 5125:return Ff;case 36294:return Of;case 36295:return Bf;case 36296:return Gf;case 35678:case 36198:case 36298:case 36306:case 35682:return Hf;case 35679:case 36299:case 36307:return Vf;case 35680:case 36300:case 36308:case 36293:return Wf;case 36289:case 36303:case 36311:case 36292:return kf}}class Xf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rf(t.type)}}class qf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zf(t.type)}}class Yf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let c=0,d=r.length;c!==d;++c){const T=r[c];T.setValue(n,t[T.id],i)}}}const Zn=/(\w+)(\])?(\[|\.)?/g;function Ra(e,n){e.seq.push(n),e.map[n.id]=n}function Kf(e,n,t){const i=e.name,r=i.length;for(Zn.lastIndex=0;;){const c=Zn.exec(i),d=Zn.lastIndex;let T=c[1];const m=c[2]==="]",C=c[3];if(m&&(T=T|0),C===void 0||C==="["&&d+2===r){Ra(t,C===void 0?new Xf(T,e,n):new qf(T,e,n));break}else{let w=t.map[T];w===void 0&&(w=new Yf(T),Ra(t,w)),t=w}}}class Nn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){const T=n.getActiveUniform(t,d),m=n.getUniformLocation(t,T.name);Kf(T,m,this)}const r=[],c=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(d):c.push(d);r.length>0&&(this.seq=r.concat(c))}setValue(n,t,i,r){const c=this.map[t];c!==void 0&&c.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let c=0,d=t.length;c!==d;++c){const T=t[c],m=i[T.id];m.needsUpdate!==!1&&T.setValue(n,m.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,c=n.length;r!==c;++r){const d=n[r];d.id in t&&i.push(d)}return i}}function Aa(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const $f=37297;let Zf=0;function Qf(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),c=Math.min(n+6,t.length);for(let d=r;d<c;d++){const T=d+1;i.push(`${T===n?">":" "} ${T}: ${t[d]}`)}return i.join(`
`)}const ba=new Ve;function Jf(e){at._getMatrix(ba,at.workingColorSpace,e);const n=`mat3( ${ba.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(e)){case nr:return[n,"LinearTransferOETF"];case $e:return[n,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ca(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),c=(e.getShaderInfoLog(n)||"").trim();if(i&&c==="")return"";const d=/ERROR: 0:(\d+)/.exec(c);if(d){const T=parseInt(d[1]);return t.toUpperCase()+`

`+c+`

`+Qf(e.getShaderSource(n),T)}else return c}function jf(e,n){const t=Jf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ed={[cr]:"Linear",[lr]:"Reinhard",[sr]:"Cineon",[or]:"ACESFilmic",[rr]:"AgX",[ar]:"Neutral",[ir]:"Custom"};function td(e,n){const t=ed[n];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cn=new ze;function nd(){at.getLuminanceCoefficients(Cn);const e=Cn.x.toFixed(4),n=Cn.y.toFixed(4),t=Cn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function id(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sn).join(`
`)}function ad(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function rd(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const c=e.getActiveAttrib(n,r),d=c.name;let T=1;c.type===e.FLOAT_MAT2&&(T=2),c.type===e.FLOAT_MAT3&&(T=3),c.type===e.FLOAT_MAT4&&(T=4),t[d]={type:c.type,location:e.getAttribLocation(n,d),locationSize:T}}return t}function Sn(e){return e!==""}function Pa(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function La(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const od=/^[ \t]*#include +<([\w\d./]+)>/gm;function ri(e){return e.replace(od,sd)}function sd(e,n){const t=Ie[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return ri(t)}const ld=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wa(e){return e.replace(ld,cd)}function cd(e,n,t,i){let r="";for(let c=parseInt(n);c<parseInt(t);c++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return r}function Da(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const fd={[Pn]:"SHADOWMAP_TYPE_PCF",[vn]:"SHADOWMAP_TYPE_VSM"};function dd(e){return fd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ud={[en]:"ENVMAP_MODE_REFRACTION"};function pd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":ud[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const hd={[Bo]:"ENVMAP_BLENDING_MULTIPLY",[Oo]:"ENVMAP_BLENDING_MIX",[Fo]:"ENVMAP_BLENDING_ADD"};function md(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":hd[e.combine]||"ENVMAP_BLENDING_NONE"}function _d(e,n,t,i){const r=e.getContext(),c=t.defines;let d=t.vertexShader,T=t.fragmentShader;const m=dd(t),C=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=pd(t),w=md(t),_=id(t),M=ad(c),S=r.createProgram();let N,u,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(N=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Sn).join(`
`),N.length>0&&(N+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Sn).join(`
`),u.length>0&&(u+=`
`)):(N=[Da(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sn).join(`
`),u=[Da(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+C:"",t.envMap?"#define "+A:"",t.envMap?"#define "+w:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zt?"#define TONE_MAPPING":"",t.toneMapping!==zt?Ie.tonemapping_pars_fragment:"",t.toneMapping!==zt?td("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,jf("linearToOutputTexel",t.outputColorSpace),nd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sn).join(`
`)),d=ri(d),d=Pa(d,t),d=La(d,t),T=ri(T),T=Pa(T,t),T=La(T,t),d=wa(d),T=wa(T),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,N=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,u=["#define varying in",t.glslVersion===sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const R=f+N+d,W=f+u+T,U=Aa(r,r.VERTEX_SHADER,R),F=Aa(r,r.FRAGMENT_SHADER,W);r.attachShader(S,U),r.attachShader(S,F),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function s(E){if(e.debug.checkShaderErrors){const b=r.getProgramInfoLog(S)||"",O=r.getShaderInfoLog(U)||"",g=r.getShaderInfoLog(F)||"",D=b.trim(),k=O.trim(),H=g.trim();let B=!0,Z=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,S,U,F);else{const Y=Ca(r,U,"vertex"),ee=Ca(r,F,"fragment");it("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+Y+`
`+ee)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(k===""||H==="")&&(Z=!1);Z&&(E.diagnostics={runnable:B,programLog:D,vertexShader:{log:k,prefix:N},fragmentShader:{log:H,prefix:u}})}r.deleteShader(U),r.deleteShader(F),a=new Nn(r,S),p=rd(r,S)}let a;this.getUniforms=function(){return a===void 0&&s(this),a};let p;this.getAttributes=function(){return p===void 0&&s(this),p};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(S,$f)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zf++,this.cacheKey=n,this.usedTimes=1,this.program=S,this.vertexShader=U,this.fragmentShader=F,this}let gd=0;class vd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Sd(n),t.set(n,i)),i}}class Sd{constructor(n){this.id=gd++,this.code=n,this.usedTimes=0}}function Ed(e){return e===ln||e===ni||e===ii}function Md(e,n,t,i,r,c){const d=new Io,T=new vd,m=new Set,C=[],A=new Map,w=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(a){return m.add(a),a===0?"uv":`uv${a}`}function S(a,p,P,E,b,O){const g=E.fog,D=b.geometry,k=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?E.environment:null,H=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,B=n.get(a.envMap||k,H),Z=_[a.type];let Y=i.precision;a.precision!==null&&(Y=i.getMaxPrecision(a.precision),Y!==a.precision&&qe("WebGLProgram.getParameters:",a.precision,"not supported, using",Y,"instead."));const ee=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,_e=ee!==void 0?ee.length:0;let Me=0;D.morphAttributes.position!==void 0&&(Me=1),D.morphAttributes.normal!==void 0&&(Me=2),D.morphAttributes.color!==void 0&&(Me=3);let ye,K,ce,ge;if(Z){const de=Bt[Z];ye=de.vertexShader,K=de.fragmentShader}else{ye=a.vertexShader,K=a.fragmentShader;const de=T.getVertexShaderStage(a),Ne=T.getFragmentShaderStage(a);T.update(a,de,Ne),ce=de.id,ge=Ne.id}const Ae=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Fe=b.isInstancedMesh===!0,ht=b.isBatchedMesh===!0,Ce=!!a.map,Qe=!!a.matcap,je=!!B,Be=je&&B.isPMREMTexture===!0,mt=!!a.aoMap,rt=!!a.lightMap,bt=!!a.bumpMap&&a.wireframe===!1,et=!!a.normalMap,Ut=!!a.displacementMap,_t=!!a.emissiveMap,Rt=!!a.metalnessMap,Ct=!!a.roughnessMap,Pt=a.anisotropy>0,L=a.clearcoat>0,Lt=a.diffuseRoughness>0,tt=a.dispersion>0,nt=a.retroreflectivity>0,ae=a.iridescence>0,lt=a.sheen>0,Pe=a.transmission>0,De=Pt&&!!a.anisotropyMap,h=L&&!!a.clearcoatMap,o=L&&!!a.clearcoatNormalMap,I=L&&!!a.clearcoatRoughnessMap,Q=Lt&&!!a.diffuseRoughnessMap,$=ae&&!!a.iridescenceMap,ne=ae&&!!a.iridescenceThicknessMap,re=lt&&!!a.sheenColorMap,X=lt&&!!a.sheenRoughnessMap,q=!!a.specularMap,ie=!!a.specularColorMap,ve=!!a.specularIntensityMap,v=Pe&&!!a.transmissionMap,z=Pe&&!!a.thicknessMap,J=!!a.gradientMap,te=!!a.alphaMap,le=a.alphaTest>0,fe=!!a.alphaHash,Le=!!a.extensions;let j=zt;a.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(j=e.toneMapping);const Ue=Be?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Te={shaderID:Z,shaderType:a.type,shaderName:a.name,vertexShader:ye,fragmentShader:K,defines:a.defines,customVertexShaderID:ce,customFragmentShaderID:ge,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:Y,batching:ht,batchingColor:ht&&b._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&b.instanceColor!==null,instancingMorph:Fe&&b.morphTexture!==null,outputColorSpace:Ae===null?e.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:Ce,matcap:Qe,envMap:je,envMapMode:je&&B.mapping,envMapPMREM:Be,envMapMaxLod:Be?Ue.length-1:null,envMapSize:Be?Ue[0].width:null,aoMap:mt,lightMap:rt,bumpMap:bt,normalMap:et,displacementMap:Ut,emissiveMap:_t,normalMapObjectSpace:et&&a.normalMapType===Ro,normalMapTangentSpace:et&&a.normalMapType===Li,packedNormalMap:et&&a.normalMapType===Li&&Ed(a.normalMap.format),metalnessMap:Rt,roughnessMap:Ct,anisotropy:Pt,anisotropyMap:De,clearcoat:L,clearcoatMap:h,clearcoatNormalMap:o,clearcoatRoughnessMap:I,diffuseRoughness:Lt,diffuseRoughnessMap:Q,dispersion:tt,retroreflection:nt,iridescence:ae,iridescenceMap:$,iridescenceThicknessMap:ne,sheen:lt,sheenColorMap:re,sheenRoughnessMap:X,specularMap:q,specularColorMap:ie,specularIntensityMap:ve,transmission:Pe,transmissionMap:v,thicknessMap:z,gradientMap:J,opaque:a.transparent===!1&&a.blending===Ln&&a.alphaToCoverage===!1,alphaMap:te,alphaTest:le,alphaHash:fe,combine:a.combine,mapUv:Ce&&M(a.map.channel),aoMapUv:mt&&M(a.aoMap.channel),lightMapUv:rt&&M(a.lightMap.channel),bumpMapUv:bt&&M(a.bumpMap.channel),normalMapUv:et&&M(a.normalMap.channel),displacementMapUv:Ut&&M(a.displacementMap.channel),emissiveMapUv:_t&&M(a.emissiveMap.channel),metalnessMapUv:Rt&&M(a.metalnessMap.channel),roughnessMapUv:Ct&&M(a.roughnessMap.channel),anisotropyMapUv:De&&M(a.anisotropyMap.channel),clearcoatMapUv:h&&M(a.clearcoatMap.channel),clearcoatNormalMapUv:o&&M(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&M(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&M(a.diffuseRoughnessMap.channel),iridescenceMapUv:$&&M(a.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&M(a.iridescenceThicknessMap.channel),sheenColorMapUv:re&&M(a.sheenColorMap.channel),sheenRoughnessMapUv:X&&M(a.sheenRoughnessMap.channel),specularMapUv:q&&M(a.specularMap.channel),specularColorMapUv:ie&&M(a.specularColorMap.channel),specularIntensityMapUv:ve&&M(a.specularIntensityMap.channel),transmissionMapUv:v&&M(a.transmissionMap.channel),thicknessMapUv:z&&M(a.thicknessMap.channel),alphaMapUv:te&&M(a.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(et||Pt),vertexNormals:!!D.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!D.attributes.uv&&(Ce||te),fog:!!g,useFog:a.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||D.attributes.normal===void 0&&et===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:w,reversedDepthBuffer:he,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Me,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(de=>de.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:j,decodeVideoTexture:Ce&&a.map.isVideoTexture===!0&&at.getTransfer(a.map.colorSpace)===$e,decodeVideoTextureEmissive:_t&&a.emissiveMap.isVideoTexture===!0&&at.getTransfer(a.emissiveMap.colorSpace)===$e,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===Tt,flipSided:a.side===At,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Le&&a.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&a.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:a.customProgramCacheKey()};return Te.vertexUv1s=m.has(1),Te.vertexUv2s=m.has(2),Te.vertexUv3s=m.has(3),m.clear(),Te}function N(a){const p=[];if(a.shaderID?p.push(a.shaderID):(p.push(a.customVertexShaderID),p.push(a.customFragmentShaderID)),a.defines!==void 0)for(const P in a.defines)p.push(P),p.push(a.defines[P]);return a.isRawShaderMaterial===!1&&(u(p,a),f(p,a)),p.push(a.customProgramCacheKey),p.join()}function u(a,p){a.push(p.precision),a.push(p.outputColorSpace),a.push(p.envMapMode),a.push(p.envMapPMREM),a.push(p.envMapMaxLod),a.push(p.envMapSize),a.push(p.mapUv),a.push(p.alphaMapUv),a.push(p.lightMapUv),a.push(p.aoMapUv),a.push(p.bumpMapUv),a.push(p.normalMapUv),a.push(p.displacementMapUv),a.push(p.emissiveMapUv),a.push(p.metalnessMapUv),a.push(p.roughnessMapUv),a.push(p.anisotropyMapUv),a.push(p.clearcoatMapUv),a.push(p.clearcoatNormalMapUv),a.push(p.clearcoatRoughnessMapUv),a.push(p.diffuseRoughnessMapUv),a.push(p.iridescenceMapUv),a.push(p.iridescenceThicknessMapUv),a.push(p.sheenColorMapUv),a.push(p.sheenRoughnessMapUv),a.push(p.specularMapUv),a.push(p.specularColorMapUv),a.push(p.specularIntensityMapUv),a.push(p.transmissionMapUv),a.push(p.thicknessMapUv),a.push(p.combine),a.push(p.fogExp2),a.push(p.sizeAttenuation),a.push(p.morphTargetsCount),a.push(p.numSunLights),a.push(p.numDirLights),a.push(p.numPointLights),a.push(p.numSpotLights),a.push(p.numSpotLightMaps),a.push(p.numHemiLights),a.push(p.numRectAreaLights),a.push(p.numSunLightShadows),a.push(p.numDirLightShadows),a.push(p.numPointLightShadows),a.push(p.numSpotLightShadows),a.push(p.numSpotLightShadowsWithMaps),a.push(p.numLightProbeGrids),a.push(p.shadowMapType),a.push(p.toneMapping),a.push(p.numClippingPlanes),a.push(p.numClipIntersection),a.push(p.depthPacking)}function f(a,p){d.disableAll(),p.instancing&&d.enable(0),p.instancingColor&&d.enable(1),p.instancingMorph&&d.enable(2),p.matcap&&d.enable(3),p.envMap&&d.enable(4),p.normalMapObjectSpace&&d.enable(5),p.normalMapTangentSpace&&d.enable(6),p.clearcoat&&d.enable(7),p.iridescence&&d.enable(8),p.alphaTest&&d.enable(9),p.vertexColors&&d.enable(10),p.vertexAlphas&&d.enable(11),p.vertexUv1s&&d.enable(12),p.vertexUv2s&&d.enable(13),p.vertexUv3s&&d.enable(14),p.vertexTangents&&d.enable(15),p.anisotropy&&d.enable(16),p.alphaHash&&d.enable(17),p.batching&&d.enable(18),p.dispersion&&d.enable(19),p.retroreflection&&d.enable(24),p.diffuseRoughness&&d.enable(25),p.batchingColor&&d.enable(20),p.gradientMap&&d.enable(21),p.packedNormalMap&&d.enable(22),p.vertexNormals&&d.enable(23),a.push(d.mask),d.disableAll(),p.fog&&d.enable(0),p.useFog&&d.enable(1),p.flatShading&&d.enable(2),p.logarithmicDepthBuffer&&d.enable(3),p.reversedDepthBuffer&&d.enable(4),p.skinning&&d.enable(5),p.morphTargets&&d.enable(6),p.morphNormals&&d.enable(7),p.morphColors&&d.enable(8),p.premultipliedAlpha&&d.enable(9),p.shadowMapEnabled&&d.enable(10),p.doubleSided&&d.enable(11),p.flipSided&&d.enable(12),p.useDepthPacking&&d.enable(13),p.dithering&&d.enable(14),p.transmission&&d.enable(15),p.sheen&&d.enable(16),p.opaque&&d.enable(17),p.pointsUvs&&d.enable(18),p.decodeVideoTexture&&d.enable(19),p.decodeVideoTextureEmissive&&d.enable(20),p.alphaToCoverage&&d.enable(21),p.numLightProbeGrids>0&&d.enable(22),p.hasPositionAttribute&&d.enable(23),a.push(d.mask)}function R(a){const p=_[a.type];let P;if(p){const E=Bt[p];P=To.clone(E.uniforms)}else P=a.uniforms;return P}function W(a,p){let P=A.get(p);return P!==void 0?++P.usedTimes:(P=new _d(e,p,a,r),C.push(P),A.set(p,P)),P}function U(a){if(--a.usedTimes===0){const p=C.indexOf(a);C[p]=C[C.length-1],C.pop(),A.delete(a.cacheKey),a.destroy()}}function F(a){T.remove(a)}function s(){T.dispose()}return{getParameters:S,getProgramCacheKey:N,getUniforms:R,acquireProgram:W,releaseProgram:U,releaseShaderCache:F,programs:C,dispose:s}}function xd(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let T=e.get(d);return T===void 0&&(T={},e.set(d,T)),T}function i(d){e.delete(d)}function r(d,T,m){e.get(d)[T]=m}function c(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:c}}function Td(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Ua(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Na(){const e=[];let n=0;const t=[],i=[],r=[];function c(){n=0,t.length=0,i.length=0,r.length=0}function d(_){let M=0;return _.isInstancedMesh&&(M+=2),_.isSkinnedMesh&&(M+=1),M}function T(_,M,S,N,u,f){let R=e[n];return R===void 0?(R={id:_.id,object:_,geometry:M,material:S,materialVariant:d(_),groupOrder:N,renderOrder:_.renderOrder,z:u,group:f},e[n]=R):(R.id=_.id,R.object=_,R.geometry=M,R.material=S,R.materialVariant=d(_),R.groupOrder=N,R.renderOrder=_.renderOrder,R.z=u,R.group=f),n++,R}function m(_,M,S,N,u,f,R){R.reversedDepth===!0&&(u=-u);const W=T(_,M,S,N,u,f);S.transmission>0?i.push(W):S.transparent===!0?r.push(W):t.push(W)}function C(_,M,S,N,u,f){const R=T(_,M,S,N,u,f);S.transmission>0?i.unshift(R):S.transparent===!0?r.unshift(R):t.unshift(R)}function A(_,M){t.length>1&&t.sort(_||Td),i.length>1&&i.sort(M||Ua),r.length>1&&r.sort(M||Ua)}function w(){for(let _=n,M=e.length;_<M;_++){const S=e[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:i,transparent:r,init:c,push:m,unshift:C,finish:w,sort:A}}function Rd(){let e=new WeakMap;function n(i,r){const c=e.get(i);let d;return c===void 0?(d=new Na,e.set(i,[d])):r>=c.length?(d=new Na,c.push(d)):d=c[r],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function Ad(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ze,color:new Ze};break;case"SpotLight":t={position:new ze,direction:new ze,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ze,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ze,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new ze,halfWidth:new ze,halfHeight:new ze};break}return e[n.id]=t,t}}}function bd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Cd=0;function Pd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Ld(e){const n=new Ad,t=bd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new ze,c=new rn,d=new rn;function T(C){let A=0,w=0,_=0,M=0,S=0,N=0,u=0,f=0,R=0,W=0,U=0,F=0,s=0,a=0,p=0,P=0;C.sort(Pd);for(let b=0,O=C.length;b<O;b++){const g=C[b],D=g.color,k=g.intensity,H=g.distance;let B=null;if(g.shadow&&g.shadow.map&&(g.shadow.map.texture.format===ln?B=g.shadow.map.texture:B=g.shadow.map.depthTexture||g.shadow.map.texture),g.isAmbientLight)A+=D.r*k,w+=D.g*k,_+=D.b*k;else if(g.isSunLight){const Z=n.get(g);if(Z.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){const Y=g.shadow,ee=t.get(g);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[S]=ee,i.sunShadowMap[S]=B;const _e=Y.getViewportCount();for(let Me=0;Me<_e;Me++)i.sunShadowMatrix[N+Me]=Y.getMatrix(Me),i.sunShadowCascade[N+Me]=Y._cascadeData[Me];N+=_e,S++}i.sun[M]=Z,M++}else if(g.isDirectionalLight){const Z=n.get(g);if(Z.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){const Y=g.shadow,ee=t.get(g);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.directionalShadow[u]=ee,i.directionalShadowMap[u]=B,i.directionalShadowMatrix[u]=g.shadow.matrix,F++}i.directional[u]=Z,u++}else if(g.isSpotLight){const Z=n.get(g);Z.position.setFromMatrixPosition(g.matrixWorld),Z.color.copy(D).multiplyScalar(k),Z.distance=H,Z.coneCos=Math.cos(g.angle),Z.penumbraCos=Math.cos(g.angle*(1-g.penumbra)),Z.decay=g.decay,i.spot[R]=Z;const Y=g.shadow;if(g.map&&(i.spotLightMap[p]=g.map,p++,Y.updateMatrices(g),g.castShadow&&P++),i.spotLightMatrix[R]=Y.matrix,g.castShadow){const ee=t.get(g);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.spotShadow[R]=ee,i.spotShadowMap[R]=B,a++}R++}else if(g.isRectAreaLight){const Z=n.get(g);Z.color.copy(D).multiplyScalar(k),Z.halfWidth.set(g.width*.5,0,0),Z.halfHeight.set(0,g.height*.5,0),i.rectArea[W]=Z,W++}else if(g.isPointLight){const Z=n.get(g);if(Z.color.copy(g.color).multiplyScalar(g.intensity),Z.distance=g.distance,Z.decay=g.decay,g.castShadow){const Y=g.shadow,ee=t.get(g);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,i.pointShadow[f]=ee,i.pointShadowMap[f]=B,i.pointShadowMatrix[f]=g.shadow.matrix,s++}i.point[f]=Z,f++}else if(g.isHemisphereLight){const Z=n.get(g);Z.skyColor.copy(g.color).multiplyScalar(k),Z.groundColor.copy(g.groundColor).multiplyScalar(k),i.hemi[U]=Z,U++}}W>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=w,i.ambient[2]=_;const E=i.hash;(E.sunLength!==M||E.directionalLength!==u||E.pointLength!==f||E.spotLength!==R||E.rectAreaLength!==W||E.hemiLength!==U||E.numSunShadows!==S||E.numDirectionalShadows!==F||E.numPointShadows!==s||E.numSpotShadows!==a||E.numSpotMaps!==p)&&(i.sun.length=M,i.directional.length=u,i.spot.length=R,i.rectArea.length=W,i.point.length=f,i.hemi.length=U,i.sunShadow.length=S,i.sunShadowMap.length=S,i.sunShadowMatrix.length=N,i.sunShadowCascade.length=N,i.directionalShadow.length=F,i.directionalShadowMap.length=F,i.directionalShadowMatrix.length=F,i.pointShadow.length=s,i.pointShadowMap.length=s,i.pointShadowMatrix.length=s,i.spotShadow.length=a,i.spotShadowMap.length=a,i.spotLightMatrix.length=a+p-P,i.spotLightMap.length=p,i.numSpotLightShadowsWithMaps=P,E.sunLength=M,E.directionalLength=u,E.pointLength=f,E.spotLength=R,E.rectAreaLength=W,E.hemiLength=U,E.numSunShadows=S,E.numDirectionalShadows=F,E.numPointShadows=s,E.numSpotShadows=a,E.numSpotMaps=p,i.version=Cd++)}function m(C,A){let w=0,_=0,M=0,S=0,N=0,u=0;const f=A.matrixWorldInverse;for(let R=0,W=C.length;R<W;R++){const U=C[R];if(U.isSunLight){const F=i.sun[w];F.direction.setFromMatrixPosition(U.matrixWorld),F.direction.transformDirection(f),w++}else if(U.isDirectionalLight){const F=i.directional[_];F.direction.setFromMatrixPosition(U.matrixWorld),r.setFromMatrixPosition(U.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(f),_++}else if(U.isSpotLight){const F=i.spot[S];F.position.setFromMatrixPosition(U.matrixWorld),F.position.applyMatrix4(f),F.direction.setFromMatrixPosition(U.matrixWorld),r.setFromMatrixPosition(U.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(f),S++}else if(U.isRectAreaLight){const F=i.rectArea[N];F.position.setFromMatrixPosition(U.matrixWorld),F.position.applyMatrix4(f),d.identity(),c.copy(U.matrixWorld),c.premultiply(f),d.extractRotation(c),F.halfWidth.set(U.width*.5,0,0),F.halfHeight.set(0,U.height*.5,0),F.halfWidth.applyMatrix4(d),F.halfHeight.applyMatrix4(d),N++}else if(U.isPointLight){const F=i.point[M];F.position.setFromMatrixPosition(U.matrixWorld),F.position.applyMatrix4(f),M++}else if(U.isHemisphereLight){const F=i.hemi[u];F.direction.setFromMatrixPosition(U.matrixWorld),F.direction.transformDirection(f),u++}}}return{setup:T,setupView:m,state:i}}function Ia(e){const n=new Ld(e),t=[],i=[],r=[];function c(w){A.camera=w,t.length=0,i.length=0,r.length=0}function d(w){w.isLightProbeGrid?r.push(w):t.push(w)}function T(w){i.push(w)}function m(){n.setup(t),r.sort((w,_)=>w.priority-_.priority||w.id-_.id)}function C(w){n.setupView(t,w)}const A={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:A,setupLights:m,setupLightsView:C,pushLight:d,pushShadow:T}}function wd(e){let n=new WeakMap;function t(r,c=0){const d=n.get(r);let T;return d===void 0?(T=new Ia(e),n.set(r,[T])):c>=d.length?(T=new Ia(e),d.push(T)):T=d[c],T}function i(){n=new WeakMap}return{get:t,dispose:i}}const Dd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ud=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Nd=[new ze(1,0,0),new ze(-1,0,0),new ze(0,1,0),new ze(0,-1,0),new ze(0,0,1),new ze(0,0,-1)],Id=[new ze(0,-1,0),new ze(0,-1,0),new ze(0,0,1),new ze(0,0,-1),new ze(0,-1,0),new ze(0,-1,0)],ya=new rn,gn=new ze,Qn=new ze;function yd(e,n,t){let i=new Ba;const r=new St,c=new St,d=new xt,T=new no,m=new io,C={},A=t.maxTextureSize,w={[xn]:At,[At]:xn,[Tt]:Tt},_=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Dd,fragmentShader:Ud}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const S=new sn;S.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new pt(S,_),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pn;let f=this.type;this.render=function(s,a,p){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||s.length===0)return;this.type===ao&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pn);const P=e.getRenderTarget(),E=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),O=e.state;O.setBlending(an),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const g=f!==this.type;g&&a.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=s.length;D<k;D++){const H=s[D],B=H.shadow;if(B===void 0){qe("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const Z=B.getFrameExtents();r.multiply(Z),c.copy(B.mapSize),(r.x>A||r.y>A)&&(r.x>A&&(c.x=Math.floor(A/Z.x),r.x=c.x*Z.x,B.mapSize.x=c.x),r.y>A&&(c.y=Math.floor(A/Z.y),r.y=c.y*Z.y,B.mapSize.y=c.y));const Y=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||g===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===vn){if(H.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Wt(r.x,r.y,{format:ln,type:qt,minFilter:yt,magFilter:yt,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new Tn(r.x,r.y,Ht),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=cn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Dt,B.map.depthTexture.magFilter=Dt}else H.isPointLight?(B.map=new li(r.x),B.map.depthTexture=new za(r.x,jt)):(B.map=new Wt(r.x,r.y),B.map.depthTexture=new Tn(r.x,r.y,jt)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=cn,this.type===Pn?(B.map.depthTexture.compareFunction=Y?Va:Wa,B.map.depthTexture.minFilter=yt,B.map.depthTexture.magFilter=yt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Dt,B.map.depthTexture.magFilter=Dt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const ee=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,p);const _e=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:p.layers;for(let Me=0;Me<ee;Me++){const ye=B.getCamera(Me);if(H.isPointLight){const K=B.camera,ce=B.matrix,ge=H.distance||K.far;ge!==K.far&&(K.far=ge,K.updateProjectionMatrix()),gn.setFromMatrixPosition(H.matrixWorld),K.position.copy(gn),Qn.copy(K.position),Qn.add(Nd[Me]),K.up.copy(Id[Me]),K.lookAt(Qn),K.updateMatrixWorld(),ce.makeTranslation(-gn.x,-gn.y,-gn.z),ya.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ya,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,Me),e.clear();else{Me===0&&(e.setRenderTarget(B.map),e.clear());const K=B.getViewport(Me);d.set(c.x*K.x,c.y*K.y,c.x*K.z,c.y*K.w),O.viewport(d)}i=B.getFrustum(Me),U(a,p,ye,H,_e,this.type)}B.isPointLightShadow!==!0&&this.type===vn&&R(B,p),B.needsUpdate=!1}f=this.type,u.needsUpdate=!1,e.setRenderTarget(P,E,b)};function R(s,a){const p=n.update(N);_.defines.VSM_SAMPLES!==s.blurSamples&&(_.defines.VSM_SAMPLES=s.blurSamples,M.defines.VSM_SAMPLES=s.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),s.mapPass===null?s.mapPass=new Wt(r.x,r.y,{format:ln,type:qt}):(s.mapPass.width!==s.map.width||s.mapPass.height!==s.map.height)&&s.mapPass.setSize(s.map.width,s.map.height),_.uniforms.shadow_pass.value=s.map.depthTexture,_.uniforms.resolution.value.set(s.map.width,s.map.height),_.uniforms.radius.value=s.radius,e.setRenderTarget(s.mapPass),e.clear(),e.renderBufferDirect(a,null,p,_,N,null),M.uniforms.shadow_pass.value=s.mapPass.texture,M.uniforms.resolution.value.set(s.map.width,s.map.height),M.uniforms.radius.value=s.radius,e.setRenderTarget(s.map),e.clear(),e.renderBufferDirect(a,null,p,M,N,null)}function W(s,a,p,P){let E=null;const b=p.isPointLight===!0?s.customDistanceMaterial:s.customDepthMaterial;if(b!==void 0)E=b;else if(E=p.isPointLight===!0?m:T,e.localClippingEnabled&&a.clipShadows===!0&&Array.isArray(a.clippingPlanes)&&a.clippingPlanes.length!==0||a.displacementMap&&a.displacementScale!==0||a.alphaMap&&a.alphaTest>0||a.map&&a.alphaTest>0||a.alphaToCoverage===!0){const O=E.uuid,g=a.uuid;let D=C[O];D===void 0&&(D={},C[O]=D);let k=D[g];k===void 0&&(k=E.clone(),D[g]=k,a.addEventListener("dispose",F)),E=k}if(E.visible=a.visible,E.wireframe=a.wireframe,P===vn?E.side=a.shadowSide!==null?a.shadowSide:a.side:E.side=a.shadowSide!==null?a.shadowSide:w[a.side],E.alphaMap=a.alphaMap,E.alphaTest=a.alphaToCoverage===!0?.5:a.alphaTest,E.map=a.map,E.clipShadows=a.clipShadows,E.clippingPlanes=a.clippingPlanes,E.clipIntersection=a.clipIntersection,E.displacementMap=a.displacementMap,E.displacementScale=a.displacementScale,E.displacementBias=a.displacementBias,E.wireframeLinewidth=a.wireframeLinewidth,E.linewidth=a.linewidth,p.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const O=e.properties.get(E);O.light=p}return E}function U(s,a,p,P,E,b){if(s.visible===!1)return;if(s.layers.test(E)&&(s.isMesh||s.isLine||s.isPoints)&&(s.castShadow||s.receiveShadow&&b===vn)&&(!s.frustumCulled||s.intersectsFrustum(i))){s.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,s.matrixWorld);const D=n.update(s),k=s.material;if(Array.isArray(k)){const H=D.groups;for(let B=0,Z=H.length;B<Z;B++){const Y=H[B],ee=k[Y.materialIndex];if(ee&&ee.visible){const _e=W(s,ee,P,b);s.onBeforeShadow(e,s,a,p,D,_e,Y),e.renderBufferDirect(p,null,D,_e,s,Y),s.onAfterShadow(e,s,a,p,D,_e,Y)}}}else if(k.visible){const H=W(s,k,P,b);s.onBeforeShadow(e,s,a,p,D,H,null),e.renderBufferDirect(p,null,D,H,s,null),s.onAfterShadow(e,s,a,p,D,H,null)}}const g=s.children;for(let D=0,k=g.length;D<k;D++)U(g[D],a,p,P,E,b)}function F(s){s.target.removeEventListener("dispose",F);for(const p in C){const P=C[p],E=s.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function Fd(e,n){function t(){let v=!1;const z=new xt;let J=null;const te=new xt(0,0,0,0);return{setMask:function(le){J!==le&&!v&&(e.colorMask(le,le,le,le),J=le)},setLocked:function(le){v=le},setClear:function(le,fe,Le,j,Ue){Ue===!0&&(le*=j,fe*=j,Le*=j),z.set(le,fe,Le,j),te.equals(z)===!1&&(e.clearColor(le,fe,Le,j),te.copy(z))},reset:function(){v=!1,J=null,te.set(-1,0,0,0)}}}function i(){let v=!1,z=!1,J=null,te=null,le=null;return{setReversed:function(fe){if(z!==fe){const Le=n.get("EXT_clip_control");fe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),z=fe;const j=le;le=null,this.setClear(j)}},getReversed:function(){return z},setTest:function(fe){fe?he(e.DEPTH_TEST):Fe(e.DEPTH_TEST)},setMask:function(fe){J!==fe&&!v&&(e.depthMask(fe),J=fe)},setFunc:function(fe){if(z&&(fe=Vo[fe]),te!==fe){switch(fe){case So:e.depthFunc(e.NEVER);break;case vo:e.depthFunc(e.ALWAYS);break;case go:e.depthFunc(e.LESS);break;case Ti:e.depthFunc(e.LEQUAL);break;case _o:e.depthFunc(e.EQUAL);break;case mo:e.depthFunc(e.GEQUAL);break;case ho:e.depthFunc(e.GREATER);break;case po:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}te=fe}},setLocked:function(fe){v=fe},setClear:function(fe){le!==fe&&(le=fe,z&&(fe=1-fe),e.clearDepth(fe))},reset:function(){v=!1,J=null,te=null,le=null,z=!1}}}function r(){let v=!1,z=null,J=null,te=null,le=null,fe=null,Le=null,j=null,Ue=null;return{setTest:function(Te){v||(Te?he(e.STENCIL_TEST):Fe(e.STENCIL_TEST))},setMask:function(Te){z!==Te&&!v&&(e.stencilMask(Te),z=Te)},setFunc:function(Te,de,Ne){(J!==Te||te!==de||le!==Ne)&&(e.stencilFunc(Te,de,Ne),J=Te,te=de,le=Ne)},setOp:function(Te,de,Ne){(fe!==Te||Le!==de||j!==Ne)&&(e.stencilOp(Te,de,Ne),fe=Te,Le=de,j=Ne)},setLocked:function(Te){v=Te},setClear:function(Te){Ue!==Te&&(e.clearStencil(Te),Ue=Te)},reset:function(){v=!1,z=null,J=null,te=null,le=null,fe=null,Le=null,j=null,Ue=null}}}const c=new t,d=new i,T=new r;let m={};const C=new WeakMap;let A={},w={},_={},M=new WeakMap,S=[],N=null,u=!1,f=null,R=null,W=null,U=null,F=null,s=null,a=null,p=new Ze(0,0,0),P=0,E=!1,b=null,O=null,g=null,D=null,k=null;const H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Z=0;const Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=Z>=1):Y.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=Z>=2);let ee=null,_e={};const Me=e.getParameter(e.SCISSOR_BOX),ye=e.getParameter(e.VIEWPORT),K=new xt().fromArray(Me),ce=new xt().fromArray(ye);function ge(v,z,J,te){const le=new Uint8Array(4),fe=e.createTexture();e.bindTexture(v,fe),e.texParameteri(v,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(v,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Le=0;Le<J;Le++)v===e.TEXTURE_3D||v===e.TEXTURE_2D_ARRAY?e.texImage3D(z,0,e.RGBA,1,1,te,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(z+Le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return fe}const Ae={};Ae[e.TEXTURE_2D]=ge(e.TEXTURE_2D,e.TEXTURE_2D,1),Ae[e.TEXTURE_CUBE_MAP]=ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[e.TEXTURE_2D_ARRAY]=ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ae[e.TEXTURE_3D]=ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),T.setClear(0),he(e.DEPTH_TEST),d.setFunc(Ti),et(!1),Ut(Ai),he(e.CULL_FACE),rt(an);function he(v){A[v]!==!0&&(e.enable(v),A[v]=!0)}function Fe(v){A[v]!==!1&&(e.disable(v),A[v]=!1)}function ht(v,z){return v===e.FRAMEBUFFER?_[e.DRAW_FRAMEBUFFER]===z&&_[e.READ_FRAMEBUFFER]===z?!1:(e.bindFramebuffer(e.FRAMEBUFFER,z),_[e.DRAW_FRAMEBUFFER]=z,_[e.READ_FRAMEBUFFER]=z,!0):_[v]===z?!1:(e.bindFramebuffer(v,z),_[v]=z,!0)}function Ce(v){return v===e.FRAMEBUFFER&&(v=e.DRAW_FRAMEBUFFER),_[v]||null}function Qe(v,z){let J=S,te=!1;if(v){J=M.get(z),J===void 0&&(J=[],M.set(z,J));const le=v.textures;if(J.length!==le.length||J[0]!==e.COLOR_ATTACHMENT0){for(let fe=0,Le=le.length;fe<Le;fe++)J[fe]=e.COLOR_ATTACHMENT0+fe;J.length=le.length,te=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,te=!0);te&&e.drawBuffers(J)}function je(v){return N!==v?(e.useProgram(v),N=v,!0):!1}const Be={[_n]:e.FUNC_ADD,[Nr]:e.FUNC_SUBTRACT,[Ur]:e.FUNC_REVERSE_SUBTRACT};Be[Wo]=e.MIN,Be[ko]=e.MAX;const mt={[Kr]:e.ZERO,[Yr]:e.ONE,[qr]:e.SRC_COLOR,[Xr]:e.SRC_ALPHA,[zr]:e.SRC_ALPHA_SATURATE,[kr]:e.DST_COLOR,[Wr]:e.DST_ALPHA,[Vr]:e.ONE_MINUS_SRC_COLOR,[Hr]:e.ONE_MINUS_SRC_ALPHA,[Gr]:e.ONE_MINUS_DST_COLOR,[Br]:e.ONE_MINUS_DST_ALPHA,[Or]:e.CONSTANT_COLOR,[Fr]:e.ONE_MINUS_CONSTANT_COLOR,[yr]:e.CONSTANT_ALPHA,[Ir]:e.ONE_MINUS_CONSTANT_ALPHA};function rt(v,z,J,te,le,fe,Le,j,Ue,Te){if(v===an){u===!0&&(Fe(e.BLEND),u=!1);return}if(u===!1&&(he(e.BLEND),u=!0),v!==xo){if(v!==f||Te!==E){if((R!==_n||F!==_n)&&(e.blendEquation(e.FUNC_ADD),R=_n,F=_n),Te)switch(v){case Ln:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Pi:e.blendFunc(e.ONE,e.ONE);break;case Ci:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case bi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:it("WebGLState: Invalid blending: ",v);break}else switch(v){case Ln:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Pi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ci:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bi:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",v);break}W=null,U=null,s=null,a=null,p.set(0,0,0),P=0,f=v,E=Te}return}le=le||z,fe=fe||J,Le=Le||te,(z!==R||le!==F)&&(e.blendEquationSeparate(Be[z],Be[le]),R=z,F=le),(J!==W||te!==U||fe!==s||Le!==a)&&(e.blendFuncSeparate(mt[J],mt[te],mt[fe],mt[Le]),W=J,U=te,s=fe,a=Le),(j.equals(p)===!1||Ue!==P)&&(e.blendColor(j.r,j.g,j.b,Ue),p.copy(j),P=Ue),f=v,E=!1}function bt(v,z){v.side===Tt?Fe(e.CULL_FACE):he(e.CULL_FACE);let J=v.side===At;z&&(J=!J),et(J),v.blending===Ln&&v.transparent===!1?rt(an):rt(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),d.setFunc(v.depthFunc),d.setTest(v.depthTest),d.setMask(v.depthWrite),c.setMask(v.colorWrite);const te=v.stencilWrite;T.setTest(te),te&&(T.setMask(v.stencilWriteMask),T.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),T.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),Rt(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function et(v){b!==v&&(v?e.frontFace(e.CW):e.frontFace(e.CCW),b=v)}function Ut(v){v!==Eo?(he(e.CULL_FACE),v!==O&&(v===Ai?e.cullFace(e.BACK):v===Mo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Fe(e.CULL_FACE),O=v}function _t(v){v!==g&&(B&&e.lineWidth(v),g=v)}function Rt(v,z,J){v?(he(e.POLYGON_OFFSET_FILL),(D!==z||k!==J)&&(D=z,k=J,d.getReversed()&&(z=-z,J=-J),e.polygonOffset(z,J))):Fe(e.POLYGON_OFFSET_FILL)}function Ct(v){v?he(e.SCISSOR_TEST):Fe(e.SCISSOR_TEST)}function Pt(v){v===void 0&&(v=e.TEXTURE0+H-1),ee!==v&&(e.activeTexture(v),ee=v)}function L(v,z,J){J===void 0&&(ee===null?J=e.TEXTURE0+H-1:J=ee);let te=_e[J];te===void 0&&(te={type:void 0,texture:void 0},_e[J]=te),(te.type!==v||te.texture!==z)&&(ee!==J&&(e.activeTexture(J),ee=J),e.bindTexture(v,z||Ae[v]),te.type=v,te.texture=z)}function Lt(){const v=_e[ee];v!==void 0&&v.type!==void 0&&(e.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function tt(){try{e.compressedTexImage2D(...arguments)}catch(v){it("WebGLState:",v)}}function nt(){try{e.compressedTexImage3D(...arguments)}catch(v){it("WebGLState:",v)}}function ae(){try{e.texSubImage2D(...arguments)}catch(v){it("WebGLState:",v)}}function lt(){try{e.texSubImage3D(...arguments)}catch(v){it("WebGLState:",v)}}function Pe(){try{e.compressedTexSubImage2D(...arguments)}catch(v){it("WebGLState:",v)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(v){it("WebGLState:",v)}}function h(){try{e.texStorage2D(...arguments)}catch(v){it("WebGLState:",v)}}function o(){try{e.texStorage3D(...arguments)}catch(v){it("WebGLState:",v)}}function I(){try{e.texImage2D(...arguments)}catch(v){it("WebGLState:",v)}}function Q(){try{e.texImage3D(...arguments)}catch(v){it("WebGLState:",v)}}function $(v){return w[v]!==void 0?w[v]:e.getParameter(v)}function ne(v,z){w[v]!==z&&(e.pixelStorei(v,z),w[v]=z)}function re(v){K.equals(v)===!1&&(e.scissor(v.x,v.y,v.z,v.w),K.copy(v))}function X(v){ce.equals(v)===!1&&(e.viewport(v.x,v.y,v.z,v.w),ce.copy(v))}function q(v,z){let J=C.get(z);J===void 0&&(J=new WeakMap,C.set(z,J));let te=J.get(v);te===void 0&&(te=e.getUniformBlockIndex(z,v.name),e.uniformBlockBinding(z,te,te),J.set(v,te))}function ie(v,z,J){const le=C.get(z).get(v);m[le]!==J&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,J),m[le]=J)}function ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),A={},w={},ee=null,_e={},_={},m={},M=new WeakMap,S=[],N=null,u=!1,f=null,R=null,W=null,U=null,F=null,s=null,a=null,p=new Ze(0,0,0),P=0,E=!1,b=null,O=null,g=null,D=null,k=null,K.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),c.reset(),d.reset(),T.reset()}return{buffers:{color:c,depth:d,stencil:T},enable:he,disable:Fe,bindFramebuffer:ht,getBoundFramebuffer:Ce,drawBuffers:Qe,useProgram:je,setBlending:rt,setMaterial:bt,setFlipSided:et,setCullFace:Ut,setLineWidth:_t,setPolygonOffset:Rt,setScissorTest:Ct,activeTexture:Pt,bindTexture:L,unbindTexture:Lt,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:I,texImage3D:Q,pixelStorei:ne,getParameter:$,updateUBOMapping:q,uniformBlockBinding:ie,texStorage2D:h,texStorage3D:o,texSubImage2D:ae,texSubImage3D:lt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:De,scissor:re,viewport:X,reset:ve}}function Od(e,n,t,i,r,c,d){const T=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),C=new St,A=new WeakMap,w=new Set;let _;const M=new WeakMap,S=new Set,N=new FinalizationRegistry(h=>S.delete(h));let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(h,o){return u?new OffscreenCanvas(h,o):yo("canvas")}function R(h,o,I){let Q=1;const $=De(h);if(($.width>I||$.height>I)&&(Q=I/Math.max($.width,$.height)),Q<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){const ne=Math.floor(Q*$.width),re=Math.floor(Q*$.height);_===void 0&&(_=f(ne,re));const X=o?f(ne,re):_;return X.width=ne,X.height=re,X.getContext("2d").drawImage(h,0,0,ne,re),qe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ne+"x"+re+")."),X}else return"data"in h&&qe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),h;return h}function W(h){return h.type===Ht&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:h.generateMipmaps}function U(h){e.generateMipmap(h)}function F(h){return h.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?e.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function s(h,o,I,Q,$,ne=!1){if(h!==null){if(e[h]!==void 0)return e[h];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let re;Q&&(re=n.get("EXT_texture_norm16"),re||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=o;if(o===e.RED&&(I===e.FLOAT&&(X=e.R32F),I===e.HALF_FLOAT&&(X=e.R16F),I===e.UNSIGNED_BYTE&&(X=e.R8),I===e.UNSIGNED_SHORT&&re&&(X=re.R16_EXT),I===e.SHORT&&re&&(X=re.R16_SNORM_EXT)),o===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.R8UI),I===e.UNSIGNED_SHORT&&(X=e.R16UI),I===e.UNSIGNED_INT&&(X=e.R32UI),I===e.BYTE&&(X=e.R8I),I===e.SHORT&&(X=e.R16I),I===e.INT&&(X=e.R32I)),o===e.RG&&(I===e.FLOAT&&(X=e.RG32F),I===e.HALF_FLOAT&&(X=e.RG16F),I===e.UNSIGNED_BYTE&&(X=e.RG8),I===e.UNSIGNED_SHORT&&re&&(X=re.RG16_EXT),I===e.SHORT&&re&&(X=re.RG16_SNORM_EXT)),o===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RG8UI),I===e.UNSIGNED_SHORT&&(X=e.RG16UI),I===e.UNSIGNED_INT&&(X=e.RG32UI),I===e.BYTE&&(X=e.RG8I),I===e.SHORT&&(X=e.RG16I),I===e.INT&&(X=e.RG32I)),o===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGB8UI),I===e.UNSIGNED_SHORT&&(X=e.RGB16UI),I===e.UNSIGNED_INT&&(X=e.RGB32UI),I===e.BYTE&&(X=e.RGB8I),I===e.SHORT&&(X=e.RGB16I),I===e.INT&&(X=e.RGB32I)),o===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),I===e.UNSIGNED_INT&&(X=e.RGBA32UI),I===e.BYTE&&(X=e.RGBA8I),I===e.SHORT&&(X=e.RGBA16I),I===e.INT&&(X=e.RGBA32I)),o===e.RGB&&(I===e.UNSIGNED_SHORT&&re&&(X=re.RGB16_EXT),I===e.SHORT&&re&&(X=re.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),o===e.RGBA){const q=ne?nr:at.getTransfer($);I===e.FLOAT&&(X=e.RGBA32F),I===e.HALF_FLOAT&&(X=e.RGBA16F),I===e.UNSIGNED_BYTE&&(X=q===$e?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&re&&(X=re.RGBA16_EXT),I===e.SHORT&&re&&(X=re.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&n.get("EXT_color_buffer_float"),X}function a(h,o){let I;return h?o===null||o===jt||o===dn?I=e.DEPTH24_STENCIL8:o===Ht?I=e.DEPTH32F_STENCIL8:o===yn&&(I=e.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):o===null||o===jt||o===dn?I=e.DEPTH_COMPONENT24:o===Ht?I=e.DEPTH_COMPONENT32F:o===yn&&(I=e.DEPTH_COMPONENT16),I}function p(h,o){return W(h)===!0||h.isFramebufferTexture&&h.minFilter!==Dt&&h.minFilter!==yt?Math.log2(Math.max(o.width,o.height))+1:h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?o.mipmaps.length:1}function P(h){const o=new WeakRef(h);i.get(h).__ref=o,S.add(o),N.register(h,o,o)}function E(h){const o=i.get(h).__ref;o!==void 0&&(S.delete(o),N.unregister(o))}function b(h){g(h.target)}function O(h){D(h.target)}function g(h){h.removeEventListener("dispose",b),E(h),H(h),h.isVideoTexture&&A.delete(h),h.isHTMLTexture&&w.delete(h)}function D(h){h.removeEventListener("dispose",O),E(h),Z(h)}function k(){for(const h of S){const o=h.deref();o!==void 0&&(o.isRenderTarget===!0?D(o):g(o))}S.clear(),w.clear()}function H(h){const o=i.get(h);if(o.__webglInit===void 0)return;const I=h.source,Q=M.get(I);if(Q){const $=Q[o.__cacheKey];$.usedTimes--,$.usedTimes===0&&B(h),Object.keys(Q).length===0&&M.delete(I)}i.remove(h)}function B(h){const o=i.get(h);e.deleteTexture(o.__webglTexture);const I=h.source,Q=M.get(I);delete Q[o.__cacheKey],d.memory.textures--}function Z(h){const o=i.get(h);o.__depthDisposeCallback&&o.__depthDisposeCallback();const I=h.depthTexture;if(I&&I.renderTarget===h&&g(I),h.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(o.__webglFramebuffer[$]))for(let ne=0;ne<o.__webglFramebuffer[$].length;ne++)e.deleteFramebuffer(o.__webglFramebuffer[$][ne]);else e.deleteFramebuffer(o.__webglFramebuffer[$]);o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer[$])}else{if(Array.isArray(o.__webglFramebuffer))for(let $=0;$<o.__webglFramebuffer.length;$++)e.deleteFramebuffer(o.__webglFramebuffer[$]);else e.deleteFramebuffer(o.__webglFramebuffer);if(o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer),o.__webglMultisampledFramebuffer&&e.deleteFramebuffer(o.__webglMultisampledFramebuffer),o.__webglColorRenderbuffer)for(let $=0;$<o.__webglColorRenderbuffer.length;$++)o.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(o.__webglColorRenderbuffer[$]);o.__webglDepthRenderbuffer&&e.deleteRenderbuffer(o.__webglDepthRenderbuffer)}const Q=h.textures;for(let $=0,ne=Q.length;$<ne;$++){const re=i.get(Q[$]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),d.memory.textures--),i.remove(Q[$])}i.remove(h)}let Y=0;function ee(){Y=0}function _e(){return Y}function Me(h){Y=h}function ye(){const h=Y;return h>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(h+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,h}function K(h){const o=[];return o.push(h.wrapS),o.push(h.wrapT),o.push(h.wrapR||0),o.push(h.magFilter),o.push(h.minFilter),o.push(h.anisotropy),o.push(h.internalFormat),o.push(h.format),o.push(h.type),o.push(h.generateMipmaps),o.push(h.mipmapsAutoUpdate),o.push(h.premultiplyAlpha),o.push(h.flipY),o.push(h.unpackAlignment),o.push(h.colorSpace),o.join()}function ce(h,o){const I=i.get(h);if(h.isVideoTexture&&lt(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&I.__version!==h.version){const Q=h.image;if(Q===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(I,h,o);return}}else h.isExternalTexture&&(I.__webglTexture=h.sourceTexture?h.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+o)}function ge(h,o){const I=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&I.__version!==h.version){rt(I,h,o);return}else h.isExternalTexture&&(I.__webglTexture=h.sourceTexture?h.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+o)}function Ae(h,o){const I=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&I.__version!==h.version){rt(I,h,o);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+o)}function he(h,o){const I=i.get(h);if(h.version>0&&I.__version!==h.version){bt(I,h,o);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+o)}const Fe={[Ha]:e.REPEAT,[ei]:e.CLAMP_TO_EDGE,[$r]:e.MIRRORED_REPEAT},ht={[Dt]:e.NEAREST,[kn]:e.NEAREST_MIPMAP_NEAREST,[Ri]:e.NEAREST_MIPMAP_LINEAR,[yt]:e.LINEAR,[Zr]:e.LINEAR_MIPMAP_NEAREST,[Mn]:e.LINEAR_MIPMAP_LINEAR},Ce={[to]:e.NEVER,[ka]:e.ALWAYS,[eo]:e.LESS,[Wa]:e.LEQUAL,[jr]:e.EQUAL,[Va]:e.GEQUAL,[Jr]:e.GREATER,[Qr]:e.NOTEQUAL};function Qe(h,o){let I=o.magFilter,Q=o.minFilter;if(o.type===Ht&&o.format!==cn&&o.format!==Kt&&n.has("OES_texture_float_linear")===!1&&((I!==Dt||Q!==Dt&&Q!==kn)&&Xa("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=Dt,Q=Q!==Dt&&Q!==yt&&o.mipmaps.length>0?kn:Dt),e.texParameteri(h,e.TEXTURE_WRAP_S,Fe[o.wrapS]),e.texParameteri(h,e.TEXTURE_WRAP_T,Fe[o.wrapT]),(h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY)&&e.texParameteri(h,e.TEXTURE_WRAP_R,Fe[o.wrapR]),e.texParameteri(h,e.TEXTURE_MAG_FILTER,ht[I]),e.texParameteri(h,e.TEXTURE_MIN_FILTER,ht[Q]),o.compareFunction&&(e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,Ce[o.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(o.magFilter===Dt||o.minFilter!==Ri&&o.minFilter!==Mn||o.type===Ht&&n.has("OES_texture_float_linear")===!1)return;if(o.anisotropy>1||i.get(o).__currentAnisotropy){const $=n.get("EXT_texture_filter_anisotropic");e.texParameterf(h,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,r.getMaxAnisotropy())),i.get(o).__currentAnisotropy=o.anisotropy}}}function je(h,o){let I=!1;h.__webglInit===void 0&&(h.__webglInit=!0,o.addEventListener("dispose",b),P(o));const Q=o.source;let $=M.get(Q);$===void 0&&($={},M.set(Q,$));const ne=K(o);if(ne!==h.__cacheKey){$[ne]===void 0&&($[ne]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,I=!0),$[ne].usedTimes++;const re=$[h.__cacheKey];re!==void 0&&($[h.__cacheKey].usedTimes--,re.usedTimes===0&&B(o)),h.__cacheKey=ne,h.__webglTexture=$[ne].texture}return I}function Be(h,o,I){return Math.floor(Math.floor(h/I)/o)}function mt(h,o,I,Q){const ne=h.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,o.width,o.height,I,Q,o.data);else{ne.sort((ve,v)=>ve.start-v.start);let re=0;for(let ve=1;ve<ne.length;ve++){const v=ne[re],z=ne[ve],J=v.start+v.count,te=Be(z.start,o.width,4),le=Be(v.start,o.width,4);z.start<=J+1&&te===le&&Be(z.start+z.count-1,o.width,4)===te?v.count=Math.max(v.count,z.start+z.count-v.start):(++re,ne[re]=z)}ne.length=re+1;const X=t.getParameter(e.UNPACK_ROW_LENGTH),q=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,o.width);for(let ve=0,v=ne.length;ve<v;ve++){const z=ne[ve],J=Math.floor(z.start/4),te=Math.ceil(z.count/4),le=J%o.width,fe=Math.floor(J/o.width),Le=te,j=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(e.TEXTURE_2D,0,le,fe,Le,j,I,Q,o.data)}h.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,X),t.pixelStorei(e.UNPACK_SKIP_PIXELS,q),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function rt(h,o,I){let Q=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(Q=e.TEXTURE_3D);const $=je(h,o),ne=o.source;t.bindTexture(Q,h.__webglTexture,e.TEXTURE0+I);const re=i.get(ne);if(ne.version!==re.__version||$===!0){if(t.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&o.image instanceof ImageBitmap)===!1){const j=at.getPrimaries(at.workingColorSpace),Ue=o.colorSpace===tn?null:at.getPrimaries(o.colorSpace),Te=o.colorSpace===tn||j===Ue?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let q=R(o.image,!1,r.maxTextureSize);q=Pe(o,q);const ie=c.convert(o.format,o.colorSpace),ve=c.convert(o.type);let v=s(o.internalFormat,ie,ve,o.normalized,o.colorSpace,o.isVideoTexture);Qe(Q,o);let z;const J=o.mipmaps,te=o.isVideoTexture!==!0,le=re.__version===void 0||$===!0,fe=ne.dataReady,Le=p(o,q);if(o.isDepthTexture)v=a(o.format===Kt,o.type),le&&(te?t.texStorage2D(e.TEXTURE_2D,1,v,q.width,q.height):t.texImage2D(e.TEXTURE_2D,0,v,q.width,q.height,0,ie,ve,null));else if(o.isDataTexture)if(J.length>0){te&&le&&t.texStorage2D(e.TEXTURE_2D,Le,v,J[0].width,J[0].height);for(let j=0,Ue=J.length;j<Ue;j++)z=J[j],te?fe&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,z.width,z.height,ie,ve,z.data):t.texImage2D(e.TEXTURE_2D,j,v,z.width,z.height,0,ie,ve,z.data);o.generateMipmaps=!1}else te?(le&&t.texStorage2D(e.TEXTURE_2D,Le,v,q.width,q.height),fe&&mt(o,q,ie,ve)):t.texImage2D(e.TEXTURE_2D,0,v,q.width,q.height,0,ie,ve,q.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){te&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,v,J[0].width,J[0].height,q.depth);for(let j=0,Ue=J.length;j<Ue;j++)if(z=J[j],o.format!==$t)if(ie!==null)if(te){if(fe)if(o.layerUpdates.size>0){const Te=oa(z.width,z.height,o.format,o.type);for(const de of o.layerUpdates){const Ne=z.data.subarray(de*Te/z.data.BYTES_PER_ELEMENT,(de+1)*Te/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,de,z.width,z.height,1,ie,Ne)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,z.width,z.height,q.depth,ie,z.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,v,z.width,z.height,q.depth,0,z.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?fe&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,z.width,z.height,q.depth,ie,ve,z.data):t.texImage3D(e.TEXTURE_2D_ARRAY,j,v,z.width,z.height,q.depth,0,ie,ve,z.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{te&&le&&t.texStorage2D(e.TEXTURE_2D,Le,v,J[0].width,J[0].height);for(let j=0,Ue=J.length;j<Ue;j++)z=J[j],o.format!==$t?ie!==null?te?fe&&t.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,z.width,z.height,ie,z.data):t.compressedTexImage2D(e.TEXTURE_2D,j,v,z.width,z.height,0,z.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?fe&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,z.width,z.height,ie,ve,z.data):t.texImage2D(e.TEXTURE_2D,j,v,z.width,z.height,0,ie,ve,z.data)}else if(o.isDataArrayTexture)if(te){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,v,q.width,q.height,q.depth),fe)if(o.layerUpdates.size>0){const j=oa(q.width,q.height,o.format,o.type);for(const Ue of o.layerUpdates){const Te=q.data.subarray(Ue*j/q.data.BYTES_PER_ELEMENT,(Ue+1)*j/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ue,q.width,q.height,1,ie,ve,Te)}o.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ie,ve,q.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,v,q.width,q.height,q.depth,0,ie,ve,q.data);else if(o.isData3DTexture)te?(le&&t.texStorage3D(e.TEXTURE_3D,Le,v,q.width,q.height,q.depth),fe&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ie,ve,q.data)):t.texImage3D(e.TEXTURE_3D,0,v,q.width,q.height,q.depth,0,ie,ve,q.data);else if(o.isFramebufferTexture){if(le)if(te)t.texStorage2D(e.TEXTURE_2D,Le,v,q.width,q.height);else{let j=q.width,Ue=q.height;for(let Te=0;Te<Le;Te++)t.texImage2D(e.TEXTURE_2D,Te,v,j,Ue,0,ie,ve,null),j>>=1,Ue>>=1}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const j=e.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==j){j.appendChild(q),w.add(o),j.onpaint=Ne=>{const st=Ne.changedElements;for(const Nt of w)st.includes(Nt.image)&&(Nt.needsUpdate=!0)},j.requestPaint();return}let Ue;try{Ue=j.getElementImageDefaultSize(q)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;j.requestPaint();return}const Te=Math.ceil(Ue.width),de=Math.ceil(Ue.height);if(Te===0||de===0)return;(le||h.__width!==Te||h.__height!==de)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Te,de,0,e.RGBA,e.UNSIGNED_BYTE,null),h.__width=Te,h.__height=de),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,q,{width:Te,height:de}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(J.length>0){if(te&&le){const j=De(J[0]);t.texStorage2D(e.TEXTURE_2D,Le,v,j.width,j.height)}for(let j=0,Ue=J.length;j<Ue;j++)z=J[j],te?fe&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ie,ve,z):t.texImage2D(e.TEXTURE_2D,j,v,ie,ve,z);o.generateMipmaps=!1}else if(te){if(le){const j=De(q);t.texStorage2D(e.TEXTURE_2D,Le,v,j.width,j.height)}fe&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,ve,q)}else t.texImage2D(e.TEXTURE_2D,0,v,ie,ve,q);W(o)&&o.mipmapsAutoUpdate===!0&&U(Q),re.__version=ne.version,o.onUpdate&&o.onUpdate(o)}h.__version=o.version}function bt(h,o,I){if(o.image.length!==6)return;const Q=je(h,o),$=o.source;t.bindTexture(e.TEXTURE_CUBE_MAP,h.__webglTexture,e.TEXTURE0+I);const ne=i.get($);if($.version!==ne.__version||Q===!0){t.activeTexture(e.TEXTURE0+I);const re=at.getPrimaries(at.workingColorSpace),X=o.colorSpace===tn?null:at.getPrimaries(o.colorSpace),q=o.colorSpace===tn||re===X?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const ie=o.isCompressedTexture||o.image[0].isCompressedTexture,ve=o.image[0]&&o.image[0].isDataTexture,v=[];for(let de=0;de<6;de++)!ie&&!ve?v[de]=R(o.image[de],!0,r.maxCubemapSize):v[de]=ve?o.image[de].image:o.image[de],v[de]=Pe(o,v[de]);const z=v[0],J=c.convert(o.format,o.colorSpace),te=c.convert(o.type);let le=s(o.internalFormat,J,te,o.normalized,o.colorSpace);const fe=o.isVideoTexture!==!0,Le=ne.__version===void 0||Q===!0,j=$.dataReady;let Ue=p(o,z);Qe(e.TEXTURE_CUBE_MAP,o);let Te;if(o.isDepthTexture){if(le=a(o.format===Kt,o.type),Le)if(fe)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,z.width,z.height);else for(let de=0;de<6;de++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,z.width,z.height,0,J,te,null)}else if(ie){fe&&Le&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ue,le,z.width,z.height);for(let de=0;de<6;de++){Te=v[de].mipmaps;for(let Ne=0;Ne<Te.length;Ne++){const st=Te[Ne];o.format!==$t?J!==null?fe?j&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,0,0,st.width,st.height,J,st.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,le,st.width,st.height,0,st.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,0,0,st.width,st.height,J,te,st.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,le,st.width,st.height,0,J,te,st.data)}}}else{if(Te=o.mipmaps,fe&&Le){Te.length>0&&Ue++;const de=De(v[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ue,le,de.width,de.height)}for(let de=0;de<6;de++)if(ve){fe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,v[de].width,v[de].height,J,te,v[de].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,v[de].width,v[de].height,0,J,te,v[de].data);for(let Ne=0;Ne<Te.length;Ne++){const Nt=Te[Ne].image[de].image;fe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,0,0,Nt.width,Nt.height,J,te,Nt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,le,Nt.width,Nt.height,0,J,te,Nt.data)}}else{fe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,J,te,v[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,J,te,v[de]);for(let Ne=0;Ne<Te.length;Ne++){const st=Te[Ne];fe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,0,0,J,te,st.image[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,le,J,te,st.image[de])}}}W(o)&&o.mipmapsAutoUpdate===!0&&U(e.TEXTURE_CUBE_MAP),ne.__version=$.version,o.onUpdate&&o.onUpdate(o)}h.__version=o.version}function et(h,o,I,Q,$,ne){const re=c.convert(I.format,I.colorSpace),X=c.convert(I.type),q=s(I.internalFormat,re,X,I.normalized,I.colorSpace),ie=i.get(o),ve=i.get(I);if(ve.__renderTarget=o,!ie.__hasExternalTextures){const v=Math.max(1,o.width>>ne),z=Math.max(1,o.height>>ne);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?t.texImage3D($,ne,q,v,z,o.depth,0,re,X,null):t.texImage2D($,ne,q,v,z,0,re,X,null)}t.bindFramebuffer(e.FRAMEBUFFER,h),ae(o)?T.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,$,ve.__webglTexture,0,nt(o)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,$,ve.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ut(h,o,I){if(e.bindRenderbuffer(e.RENDERBUFFER,h),o.depthBuffer){const Q=o.depthTexture,$=Q&&Q.isDepthTexture?Q.type:null,ne=a(o.stencilBuffer,$),re=o.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(o)?T.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(o),ne,o.width,o.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(o),ne,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,ne,o.width,o.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,h)}else{const Q=o.textures;for(let $=0;$<Q.length;$++){const ne=Q[$],re=c.convert(ne.format,ne.colorSpace),X=c.convert(ne.type),q=s(ne.internalFormat,re,X,ne.normalized,ne.colorSpace);ae(o)?T.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(o),q,o.width,o.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(o),q,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,q,o.width,o.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _t(h,o,I){const Q=o.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,h),!(o.depthTexture&&o.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=i.get(o.depthTexture);$.__renderTarget=o;const ne=Q?o.depthTexture.image[0]:o.depthTexture.image;(!$.__webglTexture||ne.width!==o.width||ne.height!==o.height)&&(ne.width=o.width,ne.height=o.height,o.depthTexture.needsUpdate=!0),Q?he(o.depthTexture,0):ce(o.depthTexture,0);const re=$.__webglTexture,X=nt(o),q=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,ie=o.depthTexture.format===Kt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(o.depthTexture.format===cn)ae(o)?T.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,q,re,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,ie,q,re,0);else if(o.depthTexture.format===Kt)ae(o)?T.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,q,re,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,ie,q,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(h){const o=i.get(h),I=h.isWebGLCubeRenderTarget===!0;if(o.__boundDepthTexture!==h.depthTexture){const Q=h.depthTexture;if(o.__depthDisposeCallback&&o.__depthDisposeCallback(),Q){const $=()=>{delete o.__boundDepthTexture,delete o.__depthDisposeCallback,Q.removeEventListener("dispose",$)};Q.addEventListener("dispose",$),o.__depthDisposeCallback=$}o.__boundDepthTexture=Q}if(h.depthTexture&&!o.__autoAllocateDepthBuffer)if(I)for(let Q=0;Q<6;Q++)_t(o.__webglFramebuffer[Q],h,Q);else h.texture.mipmaps.length>0?_t(o.__webglFramebuffer[0],h,0):_t(o.__webglFramebuffer,h,0);else if(I){o.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[Q]),o.__webglDepthbuffer[Q]===void 0)o.__webglDepthbuffer[Q]=e.createRenderbuffer(),Ut(o.__webglDepthbuffer[Q],h,!1);else{const $=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=o.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,ne)}}else if(h.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer),o.__webglDepthbuffer===void 0)o.__webglDepthbuffer=e.createRenderbuffer(),Ut(o.__webglDepthbuffer,h,!1);else{const $=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=o.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ct(h,o,I){const Q=i.get(h);o!==void 0&&et(Q.__webglFramebuffer,h,h.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Rt(h)}function Pt(h){const o=h.texture,I=i.get(h),Q=i.get(o);h.addEventListener("dispose",O),P(h);const $=h.textures,ne=h.isWebGLCubeRenderTarget===!0,re=$.length>1;if(re||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=o.version,d.memory.textures++),ne){I.__webglFramebuffer=[];for(let X=0;X<6;X++)if(o.mipmaps.length>0){I.__webglFramebuffer[X]=[];for(let q=0;q<o.mipmaps.length;q++)I.__webglFramebuffer[X][q]=e.createFramebuffer()}else I.__webglFramebuffer[X]=e.createFramebuffer()}else{if(o.mipmaps.length>0){I.__webglFramebuffer=[];for(let X=0;X<o.mipmaps.length;X++)I.__webglFramebuffer[X]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(re)for(let X=0,q=$.length;X<q;X++){const ie=i.get($[X]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),d.memory.textures++)}if(h.samples>0&&ae(h)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let X=0;X<$.length;X++){const q=$[X];I.__webglColorRenderbuffer[X]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[X]);const ie=c.convert(q.format,q.colorSpace),ve=c.convert(q.type),v=s(q.internalFormat,ie,ve,q.normalized,q.colorSpace,h.isXRRenderTarget===!0),z=nt(h);e.renderbufferStorageMultisample(e.RENDERBUFFER,z,v,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,I.__webglColorRenderbuffer[X])}e.bindRenderbuffer(e.RENDERBUFFER,null),h.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),Ut(I.__webglDepthRenderbuffer,h,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),Qe(e.TEXTURE_CUBE_MAP,o);for(let X=0;X<6;X++)if(o.mipmaps.length>0)for(let q=0;q<o.mipmaps.length;q++)et(I.__webglFramebuffer[X][q],h,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,q);else et(I.__webglFramebuffer[X],h,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);W(o)?U(e.TEXTURE_CUBE_MAP):o.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,o.mipmaps.length-1),t.unbindTexture()}else if(re){for(let X=0,q=$.length;X<q;X++){const ie=$[X],ve=i.get(ie);let v=e.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(v=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(v,ve.__webglTexture),Qe(v,ie),et(I.__webglFramebuffer,h,ie,e.COLOR_ATTACHMENT0+X,v,0),W(ie)&&U(v)}t.unbindTexture()}else{let X=e.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(X=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(X,Q.__webglTexture),Qe(X,o),o.mipmaps.length>0)for(let q=0;q<o.mipmaps.length;q++)et(I.__webglFramebuffer[q],h,o,e.COLOR_ATTACHMENT0,X,q);else et(I.__webglFramebuffer,h,o,e.COLOR_ATTACHMENT0,X,0);W(o)?U(X):o.mipmaps.length>0&&e.texParameteri(X,e.TEXTURE_MAX_LEVEL,o.mipmaps.length-1),t.unbindTexture()}h.depthBuffer&&Rt(h)}function L(h){const o=h.textures;for(let I=0,Q=o.length;I<Q;I++){const $=o[I];if(W($)&&$.mipmapsAutoUpdate===!0){const ne=F(h),re=i.get($).__webglTexture;t.bindTexture(ne,re),U(ne),t.unbindTexture()}}}const Lt=[];function tt(h){if(h.samples>0){if(ae(h)===!1){const o=h.textures,I=h.width,Q=h.height;let $=e.COLOR_BUFFER_BIT;const ne=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=i.get(h),X=o.length>1;if(X)for(let ie=0;ie<o.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),h.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ie=0;ie<o.length;ie++){if(h.resolveDepthBuffer&&(h.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),X){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const ve=i.get(o[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ve,0)}e.blitFramebuffer(0,0,I,Q,0,0,I,Q,$,e.NEAREST),m===!0&&(Lt.length=0,Lt.push(e.COLOR_ATTACHMENT0+ie),h.depthBuffer&&h.storeMultisampledDepthBuffer===!1&&Lt.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),X)for(let ie=0;ie<o.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const ve=i.get(o[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,ve,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.storeMultisampledDepthBuffer===!1&&m){const o=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[o])}}}function nt(h){return Math.min(r.maxSamples,h.samples)}function ae(h){const o=i.get(h);return h.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&o.__useRenderToTexture!==!1}function lt(h){const o=d.render.frame;A.get(h)!==o&&(A.set(h,o),h.update())}function Pe(h,o){const I=h.colorSpace,Q=h.format,$=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||I!==ja&&I!==tn&&(at.getTransfer(I)===$e?(Q!==$t||$!==Gt)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",I)),o}function De(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(C.width=h.naturalWidth||h.width,C.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(C.width=h.displayWidth,C.height=h.displayHeight):(C.width=h.width,C.height=h.height),C}this.allocateTextureUnit=ye,this.resetTextureUnits=ee,this.getTextureUnits=_e,this.setTextureUnits=Me,this.setTexture2D=ce,this.setTexture2DArray=ge,this.setTexture3D=Ae,this.setTextureCube=he,this.rebindTextures=Ct,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ae,this.dispose=k}function Bd(e,n){function t(i,r=tn){let c;const d=at.getTransfer(r);if(i===Gt)return e.UNSIGNED_BYTE;if(i===$a)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Za)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ao)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===bo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Co)return e.BYTE;if(i===Po)return e.SHORT;if(i===yn)return e.UNSIGNED_SHORT;if(i===er)return e.INT;if(i===jt)return e.UNSIGNED_INT;if(i===Ht)return e.FLOAT;if(i===qt)return e.HALF_FLOAT;if(i===Lo)return e.ALPHA;if(i===wo)return e.RGB;if(i===$t)return e.RGBA;if(i===cn)return e.DEPTH_COMPONENT;if(i===Kt)return e.DEPTH_STENCIL;if(i===Do)return e.RED;if(i===Ka)return e.RED_INTEGER;if(i===ln)return e.RG;if(i===Ya)return e.RG_INTEGER;if(i===qa)return e.RGBA_INTEGER;if(i===qn||i===Yn||i===Kn||i===$n)if(d===$e)if(c=n.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(i===qn)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yn)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kn)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$n)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=n.get("WEBGL_compressed_texture_s3tc"),c!==null){if(i===qn)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yn)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kn)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$n)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wi||i===Di||i===Ui||i===Ni)if(c=n.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(i===wi)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Di)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ui)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ni)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ii||i===yi||i===Fi||i===Oi||i===Bi||i===ni||i===Gi)if(c=n.get("WEBGL_compressed_texture_etc"),c!==null){if(i===Ii||i===yi)return d===$e?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(i===Fi)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(i===Oi)return c.COMPRESSED_R11_EAC;if(i===Bi)return c.COMPRESSED_SIGNED_R11_EAC;if(i===ni)return c.COMPRESSED_RG11_EAC;if(i===Gi)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hi||i===Vi||i===Wi||i===ki||i===zi||i===Xi||i===qi||i===Yi||i===Ki||i===$i||i===Zi||i===Qi||i===Ji||i===ji)if(c=n.get("WEBGL_compressed_texture_astc"),c!==null){if(i===Hi)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vi)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wi)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ki)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zi)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xi)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qi)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yi)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ki)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$i)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zi)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qi)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ji)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ji)return d===$e?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ea||i===ta||i===na)if(c=n.get("EXT_texture_compression_bptc"),c!==null){if(i===ea)return d===$e?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ta)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===na)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ia||i===aa||i===ii||i===ra)if(c=n.get("EXT_texture_compression_rgtc"),c!==null){if(i===ia)return c.COMPRESSED_RED_RGTC1_EXT;if(i===aa)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ii)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ra)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Gd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Vd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ja(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new on({vertexShader:Gd,fragmentShader:Hd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wd extends so{constructor(n,t){super();const i=this;let r=null,c=1,d=null,T="local-floor",m=1,C=null,A=null,w=null,_=null,M=null,S=null;const N=typeof XRWebGLBinding<"u",u=new Vd,f={},R=t.getContextAttributes();let W=null,U=null;const F=[],s=[],a=new St;let p=null,P=null;const E=new zn;E.viewport=new xt;const b=new zn;b.viewport=new xt;const O=[E,b],g=new lo;let D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=F[K];return ce===void 0&&(ce=new Xn,F[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=F[K];return ce===void 0&&(ce=new Xn,F[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=F[K];return ce===void 0&&(ce=new Xn,F[K]=ce),ce.getHandSpace()};function H(K){const ce=s.indexOf(K.inputSource);if(ce===-1)return;const ge=F[ce];ge!==void 0&&(ge.update(K.inputSource,K.frame,C||d),ge.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Z);for(let K=0;K<F.length;K++){const ce=s[K];ce!==null&&(s[K]=null,F[K].disconnect(ce))}D=null,k=null,u.reset();for(const K in f)delete f[K];if(n.setRenderTarget(W),M=null,_=null,w=null,r=null,U=null,ye.stop(),i.isPresenting=!1,n.setPixelRatio(p),n.setSize(a.width,a.height,!1),P!==null){const K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){c=K,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){T=K,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return C||d},this.setReferenceSpace=function(K){C=K},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return w===null&&N&&(w=new XRWebGLBinding(r,t)),w},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(W=n.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Z),R.xrCompatible!==!0&&await t.makeXRCompatible(),p=n.getPixelRatio(),n.getSize(a),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ae=null,he=null;R.depth&&(he=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=R.stencil?Kt:cn,Ae=R.stencil?dn:jt);const Fe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:c};w=this.getBinding(),_=w.createProjectionLayer(Fe),r.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),U=new Wt(_.textureWidth,_.textureHeight,{format:$t,type:Gt,depthTexture:new Tn(_.textureWidth,_.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:R.stencil,colorSpace:n.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const ge={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new Wt(M.framebufferWidth,M.framebufferHeight,{format:$t,type:Gt,colorSpace:n.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),C=null,d=await r.requestReferenceSpace(T),ye.setContext(r),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function Z(K){for(let ce=0;ce<K.removed.length;ce++){const ge=K.removed[ce],Ae=s.indexOf(ge);Ae>=0&&(s[Ae]=null,F[Ae].disconnect(ge))}for(let ce=0;ce<K.added.length;ce++){const ge=K.added[ce];let Ae=s.indexOf(ge);if(Ae===-1){for(let Fe=0;Fe<F.length;Fe++)if(Fe>=s.length){s.push(ge),Ae=Fe;break}else if(s[Fe]===null){s[Fe]=ge,Ae=Fe;break}if(Ae===-1)break}const he=F[Ae];he&&he.connect(ge)}}function Y(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ce=K.near,ge=K.far;u.texture!==null&&(u.depthNear>0&&(ce=u.depthNear),u.depthFar>0&&(ge=u.depthFar)),g.near=b.near=E.near=ce,g.far=b.far=E.far=ge,(D!==g.near||k!==g.far)&&(r.updateRenderState({depthNear:g.near,depthFar:g.far}),D=g.near,k=g.far),g.layers.mask=K.layers.mask|6,E.layers.mask=g.layers.mask&-5,b.layers.mask=g.layers.mask&-3;const Ae=K.parent,he=g.cameras;Y(g,Ae);for(let Fe=0;Fe<he.length;Fe++)Y(he[Fe],Ae);g.projectionMatrix.copy(E.projectionMatrix),g.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),ee(K,g,Ae)};function ee(K,ce,ge){ge===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(ge.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=co*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(_===null&&M===null))return m},this.setFoveation=function(K){m=K,_!==null&&(_.fixedFoveation=K),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=K)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(g)},this.getCameraTexture=function(K){return f[K]};let _e=null;function Me(K,ce){if(A=ce.getViewerPose(C||d),S=ce,A!==null){const ge=A.views;M!==null&&(n.setRenderTargetFramebuffer(U,M.framebuffer),n.setRenderTarget(U));let Ae=!1;ge.length!==g.cameras.length&&(g.cameras.length=0,Ae=!0);for(let Ce=0;Ce<ge.length;Ce++){const Qe=ge[Ce];let je=null;if(M!==null)je=M.getViewport(Qe);else{const mt=w.getViewSubImage(_,Qe);je=mt.viewport,Ce===0&&(n.setRenderTargetTextures(U,mt.colorTexture,mt.depthStencilTexture),n.setRenderTarget(U))}let Be=O[Ce];Be===void 0&&(Be=new zn,Be.layers.enable(Ce),Be.viewport=new xt,O[Ce]=Be),Be.matrix.fromArray(Qe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Qe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(je.x,je.y,je.width,je.height),Ce===0&&(g.matrix.copy(Be.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),Ae===!0&&g.cameras.push(Be)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&N){w=i.getBinding();const Ce=w.getDepthInformation(ge[0]);Ce&&Ce.isValid&&Ce.texture&&u.init(Ce,r.renderState)}if(he&&he.includes("camera-access")&&N){n.state.unbindTexture(),w=i.getBinding();for(let Ce=0;Ce<ge.length;Ce++){const Qe=ge[Ce].camera;if(Qe){let je=f[Qe];je||(je=new Ja,f[Qe]=je);const Be=w.getCameraImage(Qe);je.sourceTexture=Be}}}}for(let ge=0;ge<F.length;ge++){const Ae=s[ge],he=F[ge];Ae!==null&&he!==void 0&&he.update(Ae,ce,C||d)}_e&&_e(K,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),S=null}const ye=new fr;ye.setAnimationLoop(Me),this.setAnimationLoop=function(K){_e=K},this.dispose=function(){}}}const kd=new rn,Mr=new Ve;Mr.set(-1,0,0,0,1,0,0,0,1);function zd(e,n){function t(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function i(u,f){f.color.getRGB(u.fogColor.value,Qa(e)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function r(u,f,R,W,U){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?c(u,f):f.isMeshLambertMaterial?(c(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(c(u,f),w(u,f)):f.isMeshPhongMaterial?(c(u,f),A(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(c(u,f),_(u,f),f.isMeshPhysicalMaterial&&M(u,f,U)):f.isMeshMatcapMaterial?(c(u,f),S(u,f)):f.isMeshDepthMaterial?c(u,f):f.isMeshDistanceMaterial?(c(u,f),N(u,f)):f.isMeshNormalMaterial?c(u,f):f.isLineBasicMaterial?(d(u,f),f.isLineDashedMaterial&&T(u,f)):f.isPointsMaterial?m(u,f,R,W):f.isSpriteMaterial?C(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function c(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,t(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===At&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,t(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===At&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,t(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,t(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);const R=n.get(f),W=R.envMap,U=R.envMapRotation;W&&(u.envMap.value=W,u.envMapRotation.value.setFromMatrix4(kd.makeRotationFromEuler(U)).transpose(),W.isCubeTexture&&W.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Mr),u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap&&(u.lightMap.value=f.lightMap,u.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,u.lightMapTransform)),f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,u.aoMapTransform))}function d(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform))}function T(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function m(u,f,R,W){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*R,u.scale.value=W*.5,f.map&&(u.map.value=f.map,t(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function C(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function A(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function w(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function _(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,u.roughnessMapTransform)),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function M(u,f,R){u.ior.value=f.ior,f.diffuseRoughness>0&&(u.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===At&&u.clearcoatNormalScale.value.negate())),f.dispersion>0&&(u.dispersion.value=f.dispersion),f.retroreflectivity>0&&(u.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=R.texture,u.transmissionSamplerSize.value.set(R.width,R.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,u.specularIntensityMapTransform))}function S(u,f){f.matcap&&(u.matcap.value=f.matcap)}function N(u,f){const R=n.get(f).light;u.referencePosition.value.setFromMatrixPosition(R.matrixWorld),u.nearDistance.value=R.shadow.camera.near,u.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Xd(e,n,t,i){let r={},c={};function d(R,W){const U=W.program;i.uniformBlockBinding(R,U,r[R.id])}function T(R,W){let U=r[R.id];U===void 0&&(S(R),U=m(R),r[R.id]=U,R.addEventListener("dispose",u));const F=W.program;i.updateUBOMapping(R,F);const s=n.render.frame;c[R.id]!==s&&(C(R),c[R.id]=s)}function m(R){const W=e.createBuffer(),U=R.__size,F=R.usage;return e.bindBuffer(e.UNIFORM_BUFFER,W),e.bufferData(e.UNIFORM_BUFFER,U,F),e.bindBuffer(e.UNIFORM_BUFFER,null),W}function C(R){const W=r[R.id],U=R.uniforms,F=R.__cache;e.bindBuffer(e.UNIFORM_BUFFER,W);for(let s=0,a=U.length;s<a;s++){const p=U[s];if(Array.isArray(p))for(let P=0,E=p.length;P<E;P++)A(p[P],s,P,F);else A(p,s,0,F)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function A(R,W,U,F){if(_(R,W,U,F)===!0){const s=R.__offset,a=R.value;if(Array.isArray(a)){let p=0;for(let P=0;P<a.length;P++){const E=a[P],b=N(E,!0);w(E,R.__data,p),p+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else w(a,R.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,s,R.__data)}}function w(R,W,U){typeof R=="number"||typeof R=="boolean"?W[U]=R:R.isMatrix3?(W[U]=R.elements[0],W[U+1]=R.elements[1],W[U+2]=R.elements[2],W[U+3]=0,W[U+4]=R.elements[3],W[U+5]=R.elements[4],W[U+6]=R.elements[5],W[U+7]=0,W[U+8]=R.elements[6],W[U+9]=R.elements[7],W[U+10]=R.elements[8],W[U+11]=0):ArrayBuffer.isView(R)?W.set(R.subarray(0,W.length-U),U):R.toArray(W,U)}function _(R,W,U,F){const s=R.value,a=W+"_"+U;if(Array.isArray(s)){F[a]===void 0&&(F[a]=[]);const p=F[a];let P=!1;for(let E=0;E<s.length;E++)M(s[E],p,E)===!0&&(P=!0);return P}return M(s,F,a)}function M(R,W,U){if(W[U]===void 0)return typeof R=="number"||typeof R=="boolean"?W[U]=R:ArrayBuffer.isView(R)?W[U]=R.slice():W[U]=R.clone(),!0;{const F=W[U];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return W[U]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(F.equals(R)===!1)return F.copy(R),!0}}return!1}function S(R){const W=R.uniforms;let U=0;const F=16;for(let a=0,p=W.length;a<p;a++){const P=Array.isArray(W[a])?W[a]:[W[a]];for(let E=0,b=P.length;E<b;E++){const O=P[E],g=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(W[a])||Array.isArray(O.value);let k=U;for(let B=0,Z=g.length;B<Z;B++){const Y=g[B],ee=N(Y,D),_e=U%F,Me=_e%ee.boundary,ye=_e+Me;U+=Me,ye!==0&&F-ye<ee.storage&&(U+=F-ye),B===0&&(k=U),U+=ee.storage}const H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((U-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}const s=U%F;return s>0&&(U+=F-s),R.__size=U,R.__cache={},this}function N(R,W){const U={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(U.boundary=4,U.storage=4):R.isVector2?(U.boundary=8,U.storage=8):R.isVector3||R.isColor?(U.boundary=16,U.storage=12):R.isVector4?(U.boundary=16,U.storage=16):R.isMatrix3?(U.boundary=16,U.storage=48):R.isMatrix4?(U.boundary=16,U.storage=64):R.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(U.boundary=16,U.storage=R.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",R),W===!0&&(U.boundary=16,U.storage=Math.ceil(U.storage/16)*16),U}function u(R){const W=R.target;W.removeEventListener("dispose",u),e.deleteBuffer(r[W.id]),delete r[W.id],delete c[W.id]}function f(){for(const R in r)e.deleteBuffer(r[R]);r={},c={}}return{bind:d,update:T,dispose:f}}const qd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ot=null;function Yd(){return Ot===null&&(Ot=new fo(qd,16,16,ln,qt),Ot.name="DFG_LUT",Ot.minFilter=yt,Ot.magFilter=yt,Ot.wrapS=ei,Ot.wrapT=ei,Ot.generateMipmaps=!1,Ot.needsUpdate=!0),Ot}class tu{constructor(n={}){const{canvas:t=Pr(),context:i=null,depth:r=!0,stencil:c=!1,alpha:d=!1,antialias:T=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:C=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:w=!1,reversedDepthBuffer:_=!1,outputBufferType:M=Gt}=n;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=d;const N=M,u=new Set([qa,Ya,Ka]),f=new Set([Gt,jt,yn,dn,$a,Za]),R=new Uint32Array(4),W=new Int32Array(4),U={textures:[],min:[],max:[],resolution:[],intensity:[]};let F=null,s=null;const a=[],p=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let b=!1,O=null,g=null,D=null,k=null;this._outputColorSpace=Oa;let H=0,B=0,Z=null,Y=-1,ee=null;const _e=new xt,Me=new xt;let ye=null;const K=new Ze(0);let ce=0,ge=t.width,Ae=t.height,he=1,Fe=null,ht=null;const Ce=new xt(0,0,ge,Ae),Qe=new xt(0,0,ge,Ae);let je=!1;const Be=new Ba,mt=new wr;let rt=!1,bt=!1;const et=new rn,Ut=new ze,_t=new xt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function Pt(){return Z===null?he:1}let L=i;function Lt(l,x){return t.getContext(l,x)}let tt,nt,ae,lt,Pe,De,h,o,I,Q,$,ne,re,X,q,ie,ve,v,z,J,te,le,fe;try{const l={alpha:!0,depth:r,stencil:c,antialias:T,premultipliedAlpha:m,preserveDrawingBuffer:C,powerPreference:A,failIfMajorPerformanceCaveat:w};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lr}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",de,!1),L===null){const x="webgl2";if(L=Lt(x,l),L===null)throw Lt(x)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(l){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",de,!1),it("WebGLRenderer: "+l.message),l}function Le(){tt=new Zc(L),tt.init(),te=new Bd(L,tt),nt=new Gc(L,tt,n,te),ae=new Fd(L,tt),nt.reversedDepthBuffer&&_&&ae.buffers.depth.setReversed(!0),g=L.createFramebuffer(),D=L.createFramebuffer(),k=L.createFramebuffer(),lt=new jc(L),Pe=new xd,De=new Od(L,tt,ae,Pe,nt,te,lt),h=new $c(E),o=new Qo(L),le=new Oc(L,o),I=new Qc(L,o,lt,le),Q=new tf(L,I,o,le,lt),v=new ef(L,nt,De),q=new Hc(Pe),$=new Md(E,h,tt,nt,le,q),ne=new zd(E,Pe),re=new Rd,X=new wd(tt),ve=new Fc(E,h,ae,Q,S,m),ie=new yd(E,Q,nt),fe=new Xd(L,lt,nt,ae),z=new Bc(L,tt,lt),J=new Jc(L,tt,lt),lt.programs=$.programs,E.capabilities=nt,E.extensions=tt,E.properties=Pe,E.renderLists=re,E.shadowMap=ie,E.state=ae,E.info=lt}N!==Gt&&(P=new af(N,t.width,t.height,T,r,c));const j=new Wd(E,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const l=tt.get("WEBGL_lose_context");l&&l.loseContext()},this.forceContextRestore=function(){const l=tt.get("WEBGL_lose_context");l&&l.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(l){l===void 0||l===he||(he=l,this.setSize(ge,Ae,!1))},this.getSize=function(l){return l.set(ge,Ae)},this.setSize=function(l,x,V=!0){if(j.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=l,Ae=x,t.width=Math.floor(l*he),t.height=Math.floor(x*he),V===!0&&(t.style.width=l+"px",t.style.height=x+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,l,x)},this.getDrawingBufferSize=function(l){return l.set(ge*he,Ae*he).floor()},this.setDrawingBufferSize=function(l,x,V){ge=l,Ae=x,he=V,t.width=Math.floor(l*V),t.height=Math.floor(x*V),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,l,x)},this.setEffects=function(l){if(N===Gt){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(l){for(let x=0;x<l.length;x++)if(l[x].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(l||[])},this.getCurrentViewport=function(l){return l.copy(_e)},this.getViewport=function(l){return l.copy(Ce)},this.setViewport=function(l,x,V,y){l.isVector4?Ce.set(l.x,l.y,l.z,l.w):Ce.set(l,x,V,y),ae.viewport(_e.copy(Ce).multiplyScalar(Pt()).round())},this.getScissor=function(l){return l.copy(Qe)},this.setScissor=function(l,x,V,y){l.isVector4?Qe.set(l.x,l.y,l.z,l.w):Qe.set(l,x,V,y),ae.scissor(Me.copy(Qe).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(l){ae.setScissorTest(je=l)},this.setOpaqueSort=function(l){Fe=l},this.setTransparentSort=function(l){ht=l},this.getClearColor=function(l){return l.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(l=!0,x=!0,V=!0){let y=0;if(l){let G=!1;if(Z!==null){const oe=Z.texture.format;G=u.has(oe)}if(G){const oe=Z.texture.type,Se=f.has(oe),se=ve.getClearColor(),me=ve.getClearAlpha(),be=se.r,we=se.g,Ge=se.b;Se?(R[0]=be,R[1]=we,R[2]=Ge,R[3]=me,L.clearBufferuiv(L.COLOR,0,R)):(W[0]=be,W[1]=we,W[2]=Ge,W[3]=me,L.clearBufferiv(L.COLOR,0,W))}else y|=L.COLOR_BUFFER_BIT}x&&(y|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y!==0&&L.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(l){l.setRenderer(this),O=l},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",de,!1),P!==null&&P.dispose(),ve.dispose(),re.dispose(),X.dispose(),De.dispose(),Pe.dispose(),h.dispose(),Q.dispose(),I.dispose(),le.dispose(),fe.dispose(),$.dispose(),j.dispose(),j.removeEventListener("sessionstart",di),j.removeEventListener("sessionend",ui),Zt.stop()};function Ue(l){l.preventDefault(),Mi("WebGLRenderer: Context Lost."),b=!0}function Te(){Mi("WebGLRenderer: Context Restored."),b=!1;const l=lt.autoReset,x=ie.enabled,V=ie.autoUpdate,y=ie.needsUpdate,G=ie.type;Le(),lt.autoReset=l,ie.enabled=x,ie.autoUpdate=V,ie.needsUpdate=y,ie.type=G}function de(l){it("WebGLRenderer: A WebGL context could not be created. Reason: ",l.statusMessage)}function Ne(l){const x=l.target;x.removeEventListener("dispose",Ne),st(x)}function st(l){Nt(l),Pe.remove(l)}function Nt(l){const x=Pe.get(l).programs;x!==void 0&&(x.forEach(function(V){$.releaseProgram(V)}),(l.isShaderMaterial||l.isNodeMaterial)&&$.releaseShaderCache(l))}this.renderBufferDirect=function(l,x,V,y,G,oe){x===null&&(x=Rt);const Se=G.isMesh&&G.matrixWorld.determinantAffine()<0,se=Ar(l,x,V,y,G);ae.setMaterial(y,Se);let me=V.index,be=1;if(y.wireframe===!0){if(me=I.getWireframeAttribute(V),me===void 0)return;be=2}const we=V.drawRange,Ge=V.attributes.position;let xe=we.start*be,Oe=(we.start+we.count)*be;oe!==null&&(xe=Math.max(xe,oe.start*be),Oe=Math.min(Oe,(oe.start+oe.count)*be)),me!==null?(xe=Math.max(xe,0),Oe=Math.min(Oe,me.count)):Ge!=null&&(xe=Math.max(xe,0),Oe=Math.min(Oe,Ge.count));const ot=Oe-xe;if(ot<0||ot===1/0)return;le.setup(G,y,se,V,me);let Ke,Ye=z;if(me!==null&&(Ke=o.get(me),Ye=J,Ye.setIndex(Ke)),G.isMesh)y.wireframe===!0?(ae.setLineWidth(y.wireframeLinewidth*Pt()),Ye.setMode(L.LINES)):Ye.setMode(L.TRIANGLES);else if(G.isLine){let gt=y.linewidth;gt===void 0&&(gt=1),ae.setLineWidth(gt*Pt()),G.isLineSegments?Ye.setMode(L.LINES):G.isLineLoop?Ye.setMode(L.LINE_LOOP):Ye.setMode(L.LINE_STRIP)}else G.isPoints?Ye.setMode(L.POINTS):G.isSprite&&Ye.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Ye.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const gt=G._multiDrawStarts,Ee=G._multiDrawCounts,Et=G._multiDrawCount,ke=me?o.get(me).bytesPerElement:1,Qt=Pe.get(y).currentProgram.getUniforms();for(let vt=0;vt<Et;vt++)Qt.setValue(L,"_gl_DrawID",vt),Ye.render(gt[vt]/ke,Ee[vt])}else if(G.isInstancedMesh)Ye.renderInstances(xe,ot,G.count);else if(V.isInstancedBufferGeometry){const gt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ee=Math.min(V.instanceCount,gt);Ye.renderInstances(xe,ot,Ee)}else Ye.render(xe,ot)};function fi(l,x,V,y){O!==null&&l.isNodeMaterial&&O.setObject(y,l),rt===!0&&q.setState(l,V,!1),l.transparent===!0&&l.side===Tt&&l.forceSinglePass===!1?(l.side=At,l.needsUpdate=!0,mn(l,x,y),l.side=xn,l.needsUpdate=!0,mn(l,x,y),l.side=Tt):mn(l,x,y)}this.compile=function(l,x,V=null){V===null&&(V=l),O!==null&&O.renderStart(l,x,V),s=X.get(V),s.init(x),p.push(s),V.traverseVisible(function(G){G.isLight&&G.layers.test(x.layers)&&(s.pushLight(G),G.castShadow&&s.pushShadow(G))}),l!==V&&l.traverseVisible(function(G){G.isLight&&G.layers.test(x.layers)&&(s.pushLight(G),G.castShadow&&s.pushShadow(G))}),s.setupLights(),O!==null&&O.updateLights(s.state.lightsArray),bt=this.localClippingEnabled,rt=q.init(this.clippingPlanes,bt),rt===!0&&q.setGlobalState(this.clippingPlanes,x),O!==null&&ie.render(s.state.shadowsArray,V,x);const y=new Set;return l.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const oe=G.material;if(oe)if(Array.isArray(oe))for(let Se=0;Se<oe.length;Se++){const se=oe[Se];fi(se,V,x,G),y.add(se)}else fi(oe,V,x,G),y.add(oe)}),s=p.pop(),O!==null&&O.renderEnd(),y},this.compileAsync=function(l,x,V=null){const y=this.compile(l,x,V);return new Promise(G=>{function oe(){if(y.forEach(function(Se){const me=Pe.get(Se).currentProgram;(me===void 0||me.isReady())&&y.delete(Se)}),y.size===0){G(l);return}setTimeout(oe,10)}tt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Vn=null;function Tr(l){Vn&&Vn(l)}function di(){Zt.stop()}function ui(){Zt.start()}const Zt=new fr;Zt.setAnimationLoop(Tr),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(l){Vn=l,j.setAnimationLoop(l),l===null?Zt.stop():Zt.start()},j.addEventListener("sessionstart",di),j.addEventListener("sessionend",ui),this.render=function(l,x){if(x!==void 0&&x.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;O!==null&&O.renderStart(l,x);const V=j.enabled===!0&&j.isPresenting===!0,y=P!==null&&(Z===null||V)&&P.begin(E,Z);if(l.matrixWorldAutoUpdate===!0&&l.updateMatrixWorld(),x.parent===null&&x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(x),x=j.getCamera()),l.isScene===!0&&l.onBeforeRender(E,l,x,Z),s=X.get(l,p.length),s.init(x),s.state.textureUnits=De.getTextureUnits(),p.push(s),et.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),x.isArrayCamera?mt.setFromArrayCamera(x):Be.setFromProjectionMatrix(et,xi,x.reversedDepth),bt=this.localClippingEnabled,rt=q.init(this.clippingPlanes,bt),F=re.get(l,a.length),F.init(),a.push(F),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){const Se=E.xr.getDepthSensingMesh();Se!==null&&Wn(Se,x,-1/0,E.sortObjects)}Wn(l,x,0,E.sortObjects),F.finish(),O!==null&&O.updateLights(s.state.lightsArray),E.sortObjects===!0&&F.sort(Fe,ht),Ct=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ct&&ve.addToRenderList(F,l),this.info.autoReset===!0&&this.info.reset(),rt===!0&&q.beginShadows();const G=s.state.shadowsArray;if(ie.render(G,l,x),rt===!0&&q.endShadows(),(y&&P.hasRenderPass())===!1){const Se=F.opaque,se=F.transmissive;if(s.setupLights(),x.isArrayCamera){const me=x.cameras;if(se.length>0)for(let be=0,we=me.length;be<we;be++){const Ge=me[be];hi(Se,se,l,Ge)}Ct&&ve.render(l);for(let be=0,we=me.length;be<we;be++){const Ge=me[be];pi(F,l,Ge,Ge.viewport)}}else se.length>0&&hi(Se,se,l,x),Ct&&ve.render(l),pi(F,l,x)}Z!==null&&B===0&&(De.updateMultisampleRenderTarget(Z),De.updateRenderTargetMipmap(Z)),y&&P.end(E),l.isScene===!0&&l.onAfterRender(E,l,x),le.resetDefaultState(),Y=-1,ee=null,p.pop(),p.length>0?(s=p[p.length-1],De.setTextureUnits(s.state.textureUnits),rt===!0&&q.setGlobalState(E.clippingPlanes,s.state.camera)):s=null,a.pop(),a.length>0?F=a[a.length-1]:F=null,O!==null&&O.renderEnd()};function Wn(l,x,V,y){if(l.visible===!1)return;if(l.layers.test(x.layers)){if(l.isGroup)V=l.renderOrder;else if(l.isLOD)l.autoUpdate===!0&&l.update(x);else if(l.isLight)s.pushLight(l),l.castShadow&&s.pushShadow(l);else if(l.isSprite){const Se=x.isArrayCamera?mt:Be;if(!l.frustumCulled||l.intersectsFrustum(Se)){y&&_t.setFromMatrixPosition(l.matrixWorld).applyMatrix4(et);const se=Q.update(l),me=l.material;me.visible&&F.push(l,se,me,V,_t.z,null,x)}}else if(l.isMesh||l.isLine||l.isPoints){const Se=x.isArrayCamera?mt:Be;if(!l.frustumCulled||l.intersectsFrustum(Se)){const se=Q.update(l),me=l.material;if(y&&(l.boundingSphere!==void 0?(l.boundingSphere===null&&l.computeBoundingSphere(),_t.copy(l.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),_t.copy(se.boundingSphere.center)),_t.applyMatrix4(l.matrixWorld).applyMatrix4(et)),Array.isArray(me)){const be=se.groups;for(let we=0,Ge=be.length;we<Ge;we++){const xe=be[we],Oe=me[xe.materialIndex];Oe&&Oe.visible&&F.push(l,se,Oe,V,_t.z,xe,x)}}else me.visible&&F.push(l,se,me,V,_t.z,null,x)}}}const oe=l.children;for(let Se=0,se=oe.length;Se<se;Se++)Wn(oe[Se],x,V,y)}function pi(l,x,V,y){const{opaque:G,transmissive:oe,transparent:Se}=l;s.setupLightsView(V),rt===!0&&q.setGlobalState(E.clippingPlanes,V),y&&ae.viewport(_e.copy(y)),G.length>0&&Rn(G,x,V),oe.length>0&&Rn(oe,x,V),Se.length>0&&Rn(Se,x,V),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function hi(l,x,V,y){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(s.state.transmissionRenderTarget[y.id]===void 0){const xe=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");s.state.transmissionRenderTarget[y.id]=new Wt(1,1,{generateMipmaps:!0,type:xe?qt:Gt,minFilter:Mn,samples:Math.max(4,nt.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const oe=s.state.transmissionRenderTarget[y.id],Se=y.viewport||_e;oe.setSize(Se.z*E.transmissionResolutionScale,Se.w*E.transmissionResolutionScale);const se=E.getRenderTarget(),me=E.getActiveCubeFace(),be=E.getActiveMipmapLevel();E.setRenderTarget(oe),E.getClearColor(K),ce=E.getClearAlpha(),ce<1&&E.setClearColor(16777215,.5),E.clear(),Ct&&ve.render(V);const we=E.toneMapping;E.toneMapping=zt;const Ge=y.viewport;if(y.viewport!==void 0&&(y.viewport=void 0),s.setupLightsView(y),rt===!0&&q.setGlobalState(E.clippingPlanes,y),Rn(l,V,y),De.updateMultisampleRenderTarget(oe),De.updateRenderTargetMipmap(oe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Oe=0,ot=x.length;Oe<ot;Oe++){const Ke=x[Oe],{object:Ye,geometry:gt,material:Ee,group:Et}=Ke;if(Ee.side===Tt&&Ye.layers.test(y.layers)){const ke=Ee.side;Ee.side=At,Ee.needsUpdate=!0,mi(Ye,V,y,gt,Ee,Et),Ee.side=ke,Ee.needsUpdate=!0,xe=!0}}xe===!0&&(De.updateMultisampleRenderTarget(oe),De.updateRenderTargetMipmap(oe))}E.setRenderTarget(se,me,be),E.setClearColor(K,ce),Ge!==void 0&&(y.viewport=Ge),E.toneMapping=we}function Rn(l,x,V){const y=x.isScene===!0?x.overrideMaterial:null;for(let G=0,oe=l.length;G<oe;G++){const Se=l[G],{object:se,geometry:me,group:be}=Se;let we=Se.material;we.allowOverride===!0&&y!==null&&(we=y),se.layers.test(V.layers)&&mi(se,x,V,me,we,be)}}function mi(l,x,V,y,G,oe){O!==null&&G.isNodeMaterial&&O.setObject(l,G),l.onBeforeRender(E,x,V,y,G,oe),l.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,l.matrixWorld),l.normalMatrix.getNormalMatrix(l.modelViewMatrix),G.onBeforeRender(E,x,V,y,l,oe),G.transparent===!0&&G.side===Tt&&G.forceSinglePass===!1?(G.side=At,G.needsUpdate=!0,E.renderBufferDirect(V,x,y,G,l,oe),G.side=xn,G.needsUpdate=!0,E.renderBufferDirect(V,x,y,G,l,oe),G.side=Tt):E.renderBufferDirect(V,x,y,G,l,oe),l.onAfterRender(E,x,V,y,G,oe)}function _i(l){let x=0;for(const V of l)V.texture!==null&&x++;return x}function mn(l,x,V){x.isScene!==!0&&(x=Rt);const y=Pe.get(l),G=s.state.lights,oe=s.state.shadowsArray,Se=G.state.version,se=$.getParameters(l,G.state,oe,x,V,s.state.lightProbeGridArray),me=$.getProgramCacheKey(se);let be=y.programs;y.environment=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?x.environment:null,y.fog=x.fog;const we=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap;y.envMap=h.get(l.envMap||y.environment,we),y.envMapRotation=y.environment!==null&&l.envMap===null?x.environmentRotation:l.envMapRotation,be===void 0&&(l.addEventListener("dispose",Ne),be=new Map,y.programs=be,y.programVariants=new Map);let Ge=be.get(me);if(Ge!==void 0){if(y.currentProgram===Ge&&y.lightsStateVersion===Se)return vi(l,se),Ge}else se.uniforms=$.getUniforms(l),O!==null&&l.isNodeMaterial&&O.build(l,V,se),l.onBeforeCompile(se,E),Ge=$.acquireProgram(se,me),be.set(me,Ge),y.uniforms=se.uniforms;const xe=y.uniforms;return(!l.isShaderMaterial&&!l.isRawShaderMaterial||l.clipping===!0)&&(xe.clippingPlanes=q.uniform),vi(l,se),y.needsLights=Cr(l),y.lightsStateVersion=Se,y.needsLights&&(xe.ambientLightColor.value=G.state.ambient,xe.sunLights.value=G.state.sun,xe.sunLightShadows.value=G.state.sunShadow,xe.directionalLights.value=G.state.directional,xe.directionalLightShadows.value=G.state.directionalShadow,xe.spotLights.value=G.state.spot,xe.spotLightShadows.value=G.state.spotShadow,xe.rectAreaLights.value=G.state.rectArea,xe.ltc_1.value=G.state.rectAreaLTC1,xe.ltc_2.value=G.state.rectAreaLTC2,xe.pointLights.value=G.state.point,xe.pointLightShadows.value=G.state.pointShadow,xe.hemisphereLights.value=G.state.hemi,xe.sunShadowMatrix.value=G.state.sunShadowMatrix,xe.sunShadowCascade.value=G.state.sunShadowCascade,xe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,xe.spotLightMatrix.value=G.state.spotLightMatrix,xe.spotLightMap.value=G.state.spotLightMap,xe.pointShadowMatrix.value=G.state.pointShadowMatrix),y.numLightProbeGrids=_i(s.state.lightProbeGridArray),y.currentProgram=Ge,y.uniformsList=null,Ge}function Rr(l,x,V,y,G){const oe=Pe.get(l),Se=oe.currentProgram.id+","+y+","+G;let se=oe.programVariants.get(Se);return se===void 0?(se=mn(l,x,V),oe.programVariants.set(Se,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=y,oe.toneMapping=G),se}function gi(l){if(l.uniformsList===null){const x=l.currentProgram.getUniforms();l.uniformsList=Nn.seqWithValue(x.seq,l.uniforms)}return l.uniformsList}function vi(l,x){const V=Pe.get(l);V.outputColorSpace=x.outputColorSpace,V.batching=x.batching,V.batchingColor=x.batchingColor,V.instancing=x.instancing,V.instancingColor=x.instancingColor,V.instancingMorph=x.instancingMorph,V.skinning=x.skinning,V.morphTargets=x.morphTargets,V.morphNormals=x.morphNormals,V.morphColors=x.morphColors,V.morphTargetsCount=x.morphTargetsCount,V.numClippingPlanes=x.numClippingPlanes,V.numIntersection=x.numClipIntersection,V.vertexAlphas=x.vertexAlphas,V.vertexTangents=x.vertexTangents,V.toneMapping=x.toneMapping}function Ar(l,x,V,y,G){x.isScene!==!0&&(x=Rt),De.resetTextureUnits();const oe=x.fog,Se=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?x.environment:null,se=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:at.workingColorSpace,me=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,be=h.get(y.envMap||Se,me),we=y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ge=!!V.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),xe=!!V.morphAttributes.position,Oe=!!V.morphAttributes.normal,ot=!!V.morphAttributes.color;let Ke=zt;y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ke=E.toneMapping);const Ye=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,gt=Ye!==void 0?Ye.length:0,Ee=Pe.get(y),Et=s.state.lights;if(rt===!0&&(bt===!0||l!==ee)){const Je=l===ee&&y.id===Y;q.setState(y,l,Je)}let ke=!1,Qt=!1;y.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Et.state.version||G.isBatchedMesh&&Ee.batching===!1||!G.isBatchedMesh&&Ee.batching===!0||G.isBatchedMesh&&Ee.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ee.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ee.instancing===!1||!G.isInstancedMesh&&Ee.instancing===!0||G.isSkinnedMesh&&Ee.skinning===!1||!G.isSkinnedMesh&&Ee.skinning===!0||G.isInstancedMesh&&Ee.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ee.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ee.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ee.instancingMorph===!1&&G.morphTexture!==null||Ee.envMap!==be||y.fog===!0&&Ee.fog!==oe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==q.numPlanes||Ee.numIntersection!==q.numIntersection)||Ee.vertexAlphas!==we||Ee.vertexTangents!==Ge||Ee.morphTargets!==xe||Ee.morphNormals!==Oe||Ee.morphColors!==ot||Ee.morphTargetsCount!==gt||Ee.numLightProbeGrids!==_i(s.state.lightProbeGridArray)?ke=!0:(Ee.outputColorSpace!==se||Ee.toneMapping!==Ke)&&(Qt=!0):(ke=!0,Ee.__version=y.version);let vt=Ee.currentProgram;(ke===!0||Qt===!0)&&(vt=Qt===!0?Rr(y,x,G,se,Ke):mn(y,x,G),O&&y.isNodeMaterial&&O.onUpdateProgram(y,vt,Ee));let An=!1,Yt=!1,Jt=!1;const We=vt.getUniforms(),ut=Ee.uniforms;if(ae.useProgram(vt.program)&&(An=!0,Yt=!0,Jt=!0),y.id!==Y&&(Y=y.id,Yt=!0),An||ee!==l){ae.buffers.depth.getReversed()&&l.reversedDepth!==!0&&(l._reversedDepth=!0,l.updateProjectionMatrix()),We.setValue(L,"projectionMatrix",l.projectionMatrix),We.setValue(L,"viewMatrix",l.matrixWorldInverse);const ct=We.map.cameraPosition;ct!==void 0&&ct.setValue(L,Ut.setFromMatrixPosition(l.matrixWorld)),nt.logarithmicDepthBuffer&&We.setValue(L,"logDepthBufFC",2/(Math.log(l.far+1)/Math.LN2)),(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)&&We.setValue(L,"isOrthographic",l.isOrthographicCamera===!0),ee!==l&&(ee=l,Yt=!0,Jt=!0)}if(Ee.needsLights&&(Et.state.sunShadowMap.length>0&&We.setValue(L,"sunShadowMap",Et.state.sunShadowMap,De),Et.state.directionalShadowMap.length>0&&We.setValue(L,"directionalShadowMap",Et.state.directionalShadowMap,De),Et.state.spotShadowMap.length>0&&We.setValue(L,"spotShadowMap",Et.state.spotShadowMap,De),Et.state.pointShadowMap.length>0&&We.setValue(L,"pointShadowMap",Et.state.pointShadowMap,De)),G.isSkinnedMesh){We.setOptional(L,G,"bindMatrix"),We.setOptional(L,G,"bindMatrixInverse");const Je=G.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),We.setValue(L,"boneTexture",Je.boneTexture,De))}G.isBatchedMesh&&(We.setOptional(L,G,"batchingTexture"),We.setValue(L,"batchingTexture",G._matricesTexture,De),We.setOptional(L,G,"batchingIdTexture"),We.setValue(L,"batchingIdTexture",G._indirectTexture,De),We.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&We.setValue(L,"batchingColorTexture",G._colorsTexture,De));const It=V.morphAttributes;if((It.position!==void 0||It.normal!==void 0||It.color!==void 0)&&v.update(G,V,vt),(Yt||Ee.receiveShadow!==G.receiveShadow)&&(Ee.receiveShadow=G.receiveShadow,We.setValue(L,"receiveShadow",G.receiveShadow)),(y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial)&&y.envMap===null&&x.environment!==null&&(ut.envMapIntensity.value=x.environmentIntensity),ut.dfgLUT!==void 0&&(ut.dfgLUT.value=Yd()),Yt){if(We.setValue(L,"toneMappingExposure",E.toneMappingExposure),Ee.needsLights&&br(ut,Jt),oe&&y.fog===!0&&ne.refreshFogUniforms(ut,oe),ne.refreshMaterialUniforms(ut,y,he,Ae,s.state.transmissionRenderTarget[l.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const Je=U;let ct=0;for(const Ft of s.state.lightProbeGridArray)Ft.texture!==null&&(Je.textures[ct]=Ft.texture,Je.min[ct]=Ft.boundingBox.min,Je.max[ct]=Ft.boundingBox.max,Je.resolution[ct]=Ft.resolution,Je.intensity[ct]=Ft.intensity,ct++);for(const Ft in Je)Je[Ft].length=ct;ut.probesSH.value=Je.textures,ut.probesMin.value=Je.min,ut.probesMax.value=Je.max,ut.probesResolution.value=Je.resolution,ut.probesIntensity.value=Je.intensity}Nn.upload(L,gi(Ee),ut,De)}if(y.isShaderMaterial&&y.uniformsNeedUpdate===!0&&(Nn.upload(L,gi(Ee),ut,De),y.uniformsNeedUpdate=!1),y.isSpriteMaterial&&We.setValue(L,"center",G.center),We.setValue(L,"modelViewMatrix",G.modelViewMatrix),We.setValue(L,"normalMatrix",G.normalMatrix),We.setValue(L,"modelMatrix",G.matrixWorld),y.uniformsGroups!==void 0){const Je=y.uniformsGroups;for(let ct=0,Ft=Je.length;ct<Ft;ct++){const Ei=Je[ct];fe.update(Ei,vt),fe.bind(Ei,vt)}}return vt}function br(l,x){l.ambientLightColor.needsUpdate=x,l.sunLights.needsUpdate=x,l.sunLightShadows.needsUpdate=x,l.directionalLights.needsUpdate=x,l.directionalLightShadows.needsUpdate=x,l.pointLights.needsUpdate=x,l.pointLightShadows.needsUpdate=x,l.spotLights.needsUpdate=x,l.spotLightShadows.needsUpdate=x,l.rectAreaLights.needsUpdate=x,l.hemisphereLights.needsUpdate=x}function Cr(l){return l.isMeshLambertMaterial||l.isMeshToonMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isShadowMaterial||l.isShaderMaterial&&l.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(l,x,V){const y=Pe.get(l);y.__autoAllocateDepthBuffer=l.resolveDepthBuffer===!1,y.__autoAllocateDepthBuffer===!1&&(y.__useRenderToTexture=!1),Pe.get(l.texture).__webglTexture=x,Pe.get(l.depthTexture).__webglTexture=y.__autoAllocateDepthBuffer?void 0:V,y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(l,x){const V=Pe.get(l);V.__webglFramebuffer=x,V.__useDefaultFramebuffer=x===void 0},this.setRenderTarget=function(l,x=0,V=0){Z=l,H=x,B=V;let y=null,G=!1,oe=!1;if(l){const se=Pe.get(l);if(se.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(L.FRAMEBUFFER,se.__webglFramebuffer),_e.copy(l.viewport),Me.copy(l.scissor),ye=l.scissorTest,ae.viewport(_e),ae.scissor(Me),ae.setScissorTest(ye),Y=-1;return}else if(se.__webglFramebuffer===void 0)De.setupRenderTarget(l);else if(se.__hasExternalTextures)De.rebindTextures(l,Pe.get(l.texture).__webglTexture,Pe.get(l.depthTexture).__webglTexture);else if(l.depthBuffer){const we=l.depthTexture;if(se.__boundDepthTexture!==we){if(we!==null&&Pe.has(we)&&(l.width!==we.image.width||l.height!==we.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(l)}}const me=l.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(oe=!0);const be=Pe.get(l).__webglFramebuffer;l.isWebGLCubeRenderTarget?(Array.isArray(be[x])?y=be[x][V]:y=be[x],G=!0):l.samples>0&&De.useMultisampledRTT(l)===!1?y=Pe.get(l).__webglMultisampledFramebuffer:Array.isArray(be)?y=be[V]:y=be,_e.copy(l.viewport),Me.copy(l.scissor),ye=l.scissorTest}else _e.copy(Ce).multiplyScalar(he).round(),Me.copy(Qe).multiplyScalar(he).round(),ye=je;if(V!==0&&(y=g),ae.bindFramebuffer(L.FRAMEBUFFER,y)&&ae.drawBuffers(l,y),ae.viewport(_e),ae.scissor(Me),ae.setScissorTest(ye),G){const se=Pe.get(l.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+x,se.__webglTexture,V)}else if(oe){const se=x;for(let me=0;me<l.textures.length;me++){const be=Pe.get(l.textures[me]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+me,be.__webglTexture,V,se)}}else if(l!==null&&V!==0){const se=Pe.get(l.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,se.__webglTexture,V)}Y=-1};function Si(l){const x=Pe.get(l);return(x.__readFormat!==l.format||x.__readType!==l.type)&&(x.__readFormat=l.format,x.__readType=l.type,x.__formatReadable=nt.textureFormatReadable(l.format),x.__typeReadable=nt.textureTypeReadable(l.type)),x}this.readRenderTargetPixels=function(l,x,V,y,G,oe,Se,se=0){if(!(l&&l.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Pe.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&Se!==void 0&&(me=me[Se]),Array.isArray(me)&&(me=me[0]),me){const be=ae.getBoundFramebuffer(L.READ_FRAMEBUFFER);ae.bindFramebuffer(L.READ_FRAMEBUFFER,me);try{const we=l.textures[se],Ge=we.format,xe=we.type;l.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+se);const Oe=Si(we);if(Oe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}x>=0&&x<=l.width-y&&V>=0&&V<=l.height-G&&L.readPixels(x,V,y,G,te.convert(Ge),te.convert(xe),oe)}finally{ae.bindFramebuffer(L.READ_FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(l,x,V,y,G,oe,Se,se=0){if(!(l&&l.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Pe.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&Se!==void 0&&(me=me[Se]),Array.isArray(me)&&(me=me[0]),me)if(x>=0&&x<=l.width-y&&V>=0&&V<=l.height-G){const be=ae.getBoundFramebuffer(L.READ_FRAMEBUFFER);ae.bindFramebuffer(L.READ_FRAMEBUFFER,me);const we=l.textures[se],Ge=we.format,xe=we.type;l.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+se);const Oe=Si(we);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.bufferData(L.PIXEL_PACK_BUFFER,oe.byteLength,L.STREAM_READ),L.readPixels(x,V,y,G,te.convert(Ge),te.convert(xe),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(L.READ_FRAMEBUFFER,be);const Ke=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Dr(L,Ke,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,oe),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ot),L.deleteSync(Ke),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(l,x=null,V=0){const y=Math.pow(2,-V),G=Math.floor(l.image.width*y),oe=Math.floor(l.image.height*y),Se=x!==null?x.x:0,se=x!==null?x.y:0;De.setTexture2D(l,0),ae.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,Se,se,G,oe),ae.unbindTexture()},this.copyTextureToTexture=function(l,x,V=null,y=null,G=0,oe=0){let Se,se,me,be,we,Ge,xe,Oe,ot;const Ke=l.isCompressedTexture?l.mipmaps[oe]:l.image;if(V!==null)Se=V.max.x-V.min.x,se=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,be=V.min.x,we=V.min.y,Ge=V.isBox3?V.min.z:0;else{const We=Math.pow(2,-G);Se=Math.floor(l.width*We),se=Math.floor(l.height*We),l.isDataArrayTexture?me=Ke.depth:l.isData3DTexture?me=Math.floor(Ke.depth*We):me=1,be=0,we=0,Ge=0}y!==null?(xe=y.x,Oe=y.y,ot=y.z):(xe=0,Oe=0,ot=0);const Ye=te.convert(x.format),gt=te.convert(x.type);let Ee;x.isData3DTexture?(De.setTexture3D(x,0),Ee=L.TEXTURE_3D):x.isDataArrayTexture||x.isCompressedArrayTexture?(De.setTexture2DArray(x,0),Ee=L.TEXTURE_2D_ARRAY):(De.setTexture2D(x,0),Ee=L.TEXTURE_2D),ae.activeTexture(L.TEXTURE0),ae.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,x.flipY),ae.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),ae.pixelStorei(L.UNPACK_ALIGNMENT,x.unpackAlignment);const Et=ae.getParameter(L.UNPACK_ROW_LENGTH),ke=ae.getParameter(L.UNPACK_IMAGE_HEIGHT),Qt=ae.getParameter(L.UNPACK_SKIP_PIXELS),vt=ae.getParameter(L.UNPACK_SKIP_ROWS),An=ae.getParameter(L.UNPACK_SKIP_IMAGES);ae.pixelStorei(L.UNPACK_ROW_LENGTH,Ke.width),ae.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ke.height),ae.pixelStorei(L.UNPACK_SKIP_PIXELS,be),ae.pixelStorei(L.UNPACK_SKIP_ROWS,we),ae.pixelStorei(L.UNPACK_SKIP_IMAGES,Ge);const Yt=l.isDataArrayTexture||l.isData3DTexture,Jt=x.isDataArrayTexture||x.isData3DTexture;if(l.isDepthTexture){const We=Pe.get(l),ut=Pe.get(x),It=Pe.get(We.__renderTarget),Je=Pe.get(ut.__renderTarget);ae.bindFramebuffer(L.READ_FRAMEBUFFER,It.__webglFramebuffer),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let ct=0;ct<me;ct++)Yt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get(l).__webglTexture,G,Ge+ct),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get(x).__webglTexture,oe,ot+ct)),L.blitFramebuffer(be,we,be+Se,we+se,xe,Oe,xe+Se,Oe+se,L.DEPTH_BUFFER_BIT,L.NEAREST);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||l.isRenderTargetTexture||Pe.has(l)){const We=Pe.get(l),ut=Pe.get(x);ae.bindFramebuffer(L.READ_FRAMEBUFFER,D),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,k);for(let It=0;It<me;It++)Yt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,We.__webglTexture,G,Ge+It):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,We.__webglTexture,G),Jt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.__webglTexture,oe,ot+It):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ut.__webglTexture,oe),G!==0?L.blitFramebuffer(be,we,be+Se,we+se,xe,Oe,xe+Se,Oe+se,L.COLOR_BUFFER_BIT,L.NEAREST):Jt?L.copyTexSubImage3D(Ee,oe,xe,Oe,ot+It,be,we,Se,se):L.copyTexSubImage2D(Ee,oe,xe,Oe,be,we,Se,se);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Jt?l.isDataTexture||l.isData3DTexture?L.texSubImage3D(Ee,oe,xe,Oe,ot,Se,se,me,Ye,gt,Ke.data):x.isCompressedArrayTexture?L.compressedTexSubImage3D(Ee,oe,xe,Oe,ot,Ke.width,Ke.height,me,Ye,Ke.data):L.texSubImage3D(Ee,oe,xe,Oe,ot,Se,se,me,Ye,gt,Ke):l.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,oe,xe,Oe,Se,se,Ye,gt,Ke.data):l.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,oe,xe,Oe,Ke.width,Ke.height,Ye,Ke.data):L.texSubImage2D(L.TEXTURE_2D,oe,xe,Oe,Se,se,Ye,gt,Ke);ae.pixelStorei(L.UNPACK_ROW_LENGTH,Et),ae.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ke),ae.pixelStorei(L.UNPACK_SKIP_PIXELS,Qt),ae.pixelStorei(L.UNPACK_SKIP_ROWS,vt),ae.pixelStorei(L.UNPACK_SKIP_IMAGES,An),oe===0&&x.generateMipmaps===!0&&x.mipmapsAutoUpdate===!0&&L.generateMipmap(Ee),ae.unbindTexture()},this.initRenderTarget=function(l){Pe.get(l).__webglFramebuffer===void 0&&De.setupRenderTarget(l)},this.initTexture=function(l){l.isCubeTexture?De.setTextureCube(l,0):l.isData3DTexture?De.setTexture3D(l,0):l.isDataArrayTexture||l.isCompressedArrayTexture?De.setTexture2DArray(l,0):De.setTexture2D(l,0),ae.unbindTexture()},this.resetState=function(){H=0,B=0,Z=null,ae.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(n),t.unpackColorSpace=at._getUnpackColorSpace()}}function oi(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),c={},d={},T=e[0].morphTargetsRelative,m=new sn;m.morphTargetsRelative=T;let C=0;for(let A=0;A<e.length;++A){const w=e[A];let _=0,M=0;if(t!==(w.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const S in w.attributes){if(!i.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;c[S]===void 0&&(c[S]=[]),c[S].push(w.attributes[S]),_++}if(_!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(T!==w.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const S in w.morphAttributes){if(!r.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(w.morphAttributes[S].length!==e[0].morphAttributes[S].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+S+'" morph attribute.'),null;d[S]===void 0&&(d[S]=[]),d[S].push(w.morphAttributes[S]),M++}if(M!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(n){let S;if(t)S=w.index.count;else if(w.attributes.position!==void 0)S=w.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;m.addGroup(C,S,A),C+=S}}if(t){let A=0;const w=[];for(let _=0;_<e.length;++_){const M=e[_].index;for(let S=0;S<M.count;++S)w.push(M.getX(S)+A);A+=e[_].attributes.position.count}m.setIndex(w)}for(const A in c){const w=Fa(c[A]);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;m.setAttribute(A,w)}for(const A in d){const w=d[A][0].length;if(w!==0){m.morphAttributes=m.morphAttributes||{},m.morphAttributes[A]=[];for(let _=0;_<w;++_){const M=[];for(let N=0;N<d[A].length;++N)M.push(d[A][N][_]);const S=Fa(M);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;m.morphAttributes[A].push(S)}}}return m}function Fa(e){let n,t,i,r=-1,c=0;for(let C=0;C<e.length;++C){const A=e[C];if(n===void 0&&(n=A.array.constructor),n!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=A.itemSize),t!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=A.normalized),i!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const w=A.isInterleavedBufferAttribute?Ht:A.gpuType;if(r===-1&&(r=w),r!==w)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;c+=A.count*t}const d=new n(c),T=new In(d,t,i);let m=0;for(let C=0;C<e.length;++C){const A=e[C];if(A.isInterleavedBufferAttribute){const w=m/t;for(let _=0,M=A.count;_<M;_++)for(let S=0;S<t;S++){const N=A.getComponent(_,S);T.setComponent(_+w,S,N)}}else d.set(A.array,m);m+=A.count*t}return r!==void 0&&(T.gpuType=r),T}const Kd=new Float64Array(1);new Int32Array(Kd.buffer);const $d="'Baloo 2','Mukta',sans-serif";function Vt(e,n,t,i=!0){const r=document.createElement("canvas");r.width=e,r.height=n,t(r.getContext("2d"),e,n);const c=new zo(r);return c.wrapS=c.wrapT=Ha,c.anisotropy=8,i&&(c.colorSpace=Oa),c}const En=e=>{e=e.index?e.toNonIndexed():e;for(const n of Object.keys(e.attributes))["position","normal","uv","color"].includes(n)||e.deleteAttribute(n);return e};function pe(e,n,t=2){e=En(e);const i=e.attributes.position,r=e.attributes.normal,c=new Ze(n),d=new Float32Array(i.count*3),T=new Float32Array(i.count*2);for(let m=0;m<i.count;m++){c.toArray(d,m*3);const C=Math.abs(r.getX(m)),A=Math.abs(r.getY(m)),w=Math.abs(r.getZ(m));A>C&&A>w?T.set([i.getX(m)/t,i.getZ(m)/t],m*2):C>w?T.set([i.getZ(m)/t,i.getY(m)/t],m*2):T.set([i.getX(m)/t,i.getY(m)/t],m*2)}return e.setAttribute("color",new In(d,3)),e.setAttribute("uv",new In(T,2)),e}const Re=(e,n,t,i=0,r=0,c=0,d=0)=>new wt(e,n,t).rotateY(d).translate(i,r,c),Xe=(e,n,t,i=0,r=20)=>new Un(e,n,t,r).translate(0,i,0),He=(e,n,t,i=!0)=>{const r=new pt(oi(n.map(En)),t);return r.castShadow=i,r.receiveShadow=!0,e.add(r),r};function Jn(e,n,t,i,r=.5){const d=[],T=[];for(let C=0;C<4;C++)for(let A=0;A<=10;A++)for(let w=0;w<=5;w++){const _=A/10*2-1,M=w/5,S=e+(n-e)*M,N=Math.abs(_)**5*(1-M)**2,u=C*Math.PI/2,f=_*S*(1+N*.06),R=S*(1+N*.06),W=i+t*(M*.72+M*M*.28)+N*r;if(d.push(f*Math.cos(u)+R*Math.sin(u),W,R*Math.cos(u)-f*Math.sin(u)),A<10&&w<5){const U=C*11*6+A*6+w;T.push(U,U+6,U+1,U+1,U+6,U+7)}}const m=new sn;return m.setAttribute("position",new fn(d,3)),m.setIndex(T),m.setAttribute("uv",new fn(new Float32Array(d.length/3*2),2)),m.computeVertexNormals(),m}const ci=(e,n,t,i,r)=>{for(let c=0;c<i;c++){const d=Math.random()<.5?0:255;e.fillStyle=`rgba(${d},${d},${d},${Math.random()*r})`,e.fillRect(Math.random()*n,Math.random()*t,1+Math.random()*3,1+Math.random()*3)}},xr=(e,n,t,i,r,c=[150,70,48])=>{e.fillStyle="#8d7a68",e.fillRect(0,0,n,t);for(let d=0,T=0;d<t;d+=r,T++)for(let m=T%2?-i/2:0;m<n;m+=i){const C=.78+Math.random()*.4;e.fillStyle=`rgb(${c.map(A=>A*C|0)})`,e.fillRect(m+1,d+1,i-2,r-2)}ci(e,n,t,2500,.12)};function Zd(e,n,t){const r=n*128,c=[],d=Vt(512,r,m=>{if(e==="brick")xr(m,512,r,16,8);else{m.fillStyle=e,m.fillRect(0,0,512,r),ci(m,512,r,5e3,.07);for(let C=0;C<26;C++){const A=Math.random()*512,w=m.createLinearGradient(0,0,0,r);w.addColorStop(0,"rgba(60,45,30,.16)"),w.addColorStop(1,"rgba(60,45,30,0)"),m.fillStyle=w,m.fillRect(A,0,2+Math.random()*12,r)}}for(let C=0;C<n;C++){const A=r-(C+1)*128;m.fillStyle="rgba(40,26,16,.5)",m.fillRect(0,A+122,512,6);for(let w=0;w<t;w++){const _=512/t,M=w*_+_/2,S=C===0&&e!=="mud",N=S?_*.78:44,u=S?92:66,f=A+(S?28:30);if(m.fillStyle="#3d2415",m.fillRect(M-N/2-8,f-8,N+16,u+14),m.fillStyle="#5d3a20",m.fillRect(M-N/2-14,f-12,N+28,6),m.fillRect(M-N/2-12,f+u+2,N+24,6),m.fillStyle=S?["#2f5d74","#7a3328","#2f5a3a","#6b5a2a"][w*7%4]:"#1b2530",m.fillRect(M-N/2,f,N,u),S){m.fillStyle="rgba(0,0,0,.22)";for(let R=0;R<u;R+=7)m.fillRect(M-N/2,f+R,N,2)}else{m.strokeStyle="#6b4526",m.lineWidth=3,m.beginPath();for(let R=1;R<3;R++)m.moveTo(M-N/2+N*R/3,f),m.lineTo(M-N/2+N*R/3,f+u);m.moveTo(M-N/2,f+u*.4),m.lineTo(M+N/2,f+u*.4),m.stroke(),m.fillStyle="rgba(190,215,235,.16)",m.fillRect(M-N/2,f,N,u*.4),Math.random()<.55&&c.push([M-N/2,f,N,u])}}}}),T=Vt(512,r,m=>{m.fillStyle="#000",m.fillRect(0,0,512,r);for(const[C,A,w,_]of c)m.fillStyle=["#ffb65c","#ffd28c","#ff9f45"][Math.random()*3|0],m.fillRect(C,A,w,_),m.fillStyle="#1a0d04",m.fillRect(C+w/3,A,3,_),m.fillRect(C+w*2/3,A,3,_),m.fillRect(C,A+_*.4,w,3)});return[d,T]}const Qd=(e=`${fa.suncoast.ne}  ·  ${fa.suncoast.en}`)=>Vt(1024,512,(n,t,i)=>{const r=n.createLinearGradient(0,0,t,i);r.addColorStop(0,"#12504e"),r.addColorStop(1,"#0c3436"),n.fillStyle=r,n.fillRect(0,0,t,i),n.fillStyle="#c8242f",n.fillRect(0,i-104,t,104),n.fillStyle="#ffd34d",n.fillRect(0,i-112,t,8),n.drawImage(ai.logo,36,52,292,292),n.textAlign="left",n.textBaseline="middle",n.fillStyle="#fff",Xt(n,Fn.appNameNe,366,138,620,170,800),n.fillStyle="#ffd34d",Xt(n,Fn.appName,366,292,620,118,700),n.textAlign="center",n.fillStyle="#fff",Xt(n,e,t/2,i-46,940,72,700),ci(n,t,i,1500,.06)});function Xt(e,n,t,i,r,c,d){do e.font=`${d} ${c}px ${$d}`;while(e.measureText(n).width>r&&(c-=4)>12);e.fillText(n,t,i)}const nu=()=>Vt(1024,512,(e,n,t)=>{e.fillStyle="#000",e.fillRect(0,0,n,t),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.filter="blur(2px)",Xt(e,Fn.appNameNe,n/2,160,900,260,800),Xt(e,Fn.appName.toUpperCase(),n/2,390,900,170,800)},!1),Jd=(e,n,t="#1c4f9c")=>Vt(512,256,(i,r,c)=>{i.fillStyle=t,i.fillRect(0,0,r,c),i.strokeStyle="#fff",i.lineWidth=8,i.strokeRect(12,12,r-24,c-24),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",Xt(i,e,r/2,96,450,100,700),Xt(i,n,r/2,186,450,62,600)}),jd=["#2b5fc4","#f3f0e6","#c72430","#2b8743","#e9b92c"];function iu(e,n){const t=la("rock2"),i=la("planks"),r=s=>new ca({roughness:.85,...s}),c=r({map:t,vertexColors:!0}),d=r({vertexColors:!0,roughness:.7}),T=r({map:i,vertexColors:!0}),m=r({color:14260766,metalness:.85,roughness:.3}),C=r({map:Vt(256,256,(s,a,p)=>xr(s,a,p,32,16)),vertexColors:!0}),A=r({side:Tt,vertexColors:!0,map:Vt(256,256,(s,a,p)=>{s.fillStyle="#fff",s.fillRect(0,0,a,p);for(let P=0;P<p;P+=16)for(let E=0;E<a;E+=16){const b=150+Math.random()*90|0;s.fillStyle=`rgb(${b},${b},${b})`,s.fillRect(E+1,P+1,14,12),s.fillStyle="rgba(0,0,0,.4)",s.fillRect(E,P+13,16,3)}})}),w=r({vertexColors:!0,side:Tt,roughness:.95}),_=r({map:Qd(n),roughness:.5,side:Tt});e&&(_.emissive.set(16777215),_.emissiveMap=_.map,_.emissiveIntensity=.45);const M=[],S=()=>new Ko,N=new ca({color:16773590,emissive:16762490,emissiveIntensity:e?6:.4});function u(s,a,p,P,E=.75){const b=Math.max(4,Math.round(a.distanceTo(p)/(E*1.25))),O=[],g=[],D=new Ze,k=p.clone().sub(a).setY(0).normalize(),H=[],B=new ze;for(let ye=0;ye<b;ye++){const K=(ye+.5)/b;B.lerpVectors(a,p,K),B.y-=P*4*K*(1-K),H.push(B.clone()),D.set(jd[ye%5]);const ce=k.x*E*.45,ge=k.z*E*.45,Ae=E*1.15,he=-k.z*.12,Fe=k.x*.12;for(const[ht,Ce]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])O.push(B.x+ce*ht+he*Ce,B.y-Ae*Ce,B.z+ge*ht+Fe*Ce),D.toArray(g,g.length)}const Z=new sn;Z.setAttribute("position",new fn(O,3)),Z.setAttribute("color",new fn(g,3)),Z.computeVertexNormals();const Y=new pt(Z,w);Y.castShadow=!0,s.add(Y);const ee=new $o(new sn().setFromPoints([a,...H,p]),new Zo({color:4866616}));s.add(ee);const _e=Float32Array.from(O),Me=Z.attributes.position;return M.push((ye,K)=>{if(!(K&&!K(Y))){for(let ce=0;ce<b;ce++)for(const ge of[2,4,5]){const Ae=ce*6+ge,he=Math.sin(ye*5+ce*1.3)*.16+Math.sin(ye*8.3+ce*2.1)*.07;Me.setX(Ae,_e[Ae*3]-k.z*he),Me.setZ(Ae,_e[Ae*3+2]+k.x*he)}Me.needsUpdate=!0}}),Y.userData.mid=a.clone().add(p).multiplyScalar(.5),Y}const f=(s,a,p)=>new ze(s,a,p),R=Vt(256,256,(s,a)=>{s.fillStyle="#e0a92c",s.fillRect(0,0,a,a),s.strokeStyle="#8c1a1a",s.lineWidth=8,s.strokeRect(6,6,a-12,a-12);for(const p of[-1,1])s.save(),s.translate(128+p*54,118),s.scale(p,1),s.fillStyle="#fff",s.beginPath(),s.moveTo(-38,6),s.quadraticCurveTo(0,-26,42,-2),s.quadraticCurveTo(6,26,-38,6),s.fill(),s.fillStyle="#1f4f9b",s.beginPath(),s.arc(2,0,15,0,7),s.fill(),s.fillStyle="#0a0a12",s.beginPath(),s.arc(2,0,7,0,7),s.fill(),s.strokeStyle="#1a120c",s.lineWidth=7,s.beginPath(),s.moveTo(-42,0),s.quadraticCurveTo(0,-38,50,-8),s.stroke(),s.strokeStyle="#8c1a1a",s.lineWidth=6,s.beginPath(),s.moveTo(-40,-22),s.quadraticCurveTo(4,-58,48,-28),s.stroke(),s.restore();s.strokeStyle="#8c1a1a",s.lineWidth=7,s.beginPath(),s.arc(128,170,11,Math.PI*1.1,Math.PI*2.6),s.quadraticCurveTo(120,196,128,210),s.stroke(),s.fillStyle="#c4202a",s.beginPath(),s.arc(128,78,7,0,7),s.fill()}),W={stupa(){const s=S(),a="#f1ece0";He(s,[pe(Re(24,6,24,0,-2.4),"#cfc4b0"),pe(Re(24,.3,24,0,.7),a),pe(Re(20,1.3,20,0,1.4),a),pe(Re(20,1.3,13,0,1.4),a),pe(Re(16,1.3,16,0,2.7),a)],c),He(s,[pe(Xe(7.4,7.6,.8,3.7,40),a),pe(new kt(6.7,44,18,0,7,0,Math.PI/2).scale(1,.84,1).translate(0,4,0),"#fbf8f0")],d);const p=Vt(512,128,(g,D,k)=>{g.clearRect(0,0,D,k),g.fillStyle="rgba(214,150,30,.85)";for(let H=0;H<8;H++)g.beginPath(),g.arc(32+H*64,0,30,0,Math.PI),g.fill()}),P=new pt(new kt(6.74,44,8,0,Math.PI*2,.55,.5).scale(1,.84,1).translate(0,4,0),r({map:p,transparent:!0}));s.add(P);const E=r({map:R,roughness:.45,metalness:.2}),b=new pt(new wt(3,2.5,3).translate(0,10.7,0),E);b.castShadow=!0,s.add(b);const O=[new wt(3.6,.35,3.6).translate(0,12.1,0)];for(let g=0;g<13;g++){const D=1.55-g*.1;O.push(Xe(D-.1,D,.3,12.5+g*.34,24))}O.push(Xe(.95,.95,.12,17.2,24),Xe(.05,.3,1.5,18,12),new kt(.26,12,8).translate(0,18.9,0)),He(s,O,m);for(const[g,D]of[[1,1],[1,-1],[-1,1],[-1,-1]])u(s,f(g*.6,17,D*.6),f(g*12.4,2.4,D*12.4),1.5,.62),He(s,[pe(Xe(.05,.07,2,1.7,6).translate(g*12.4,0,D*12.4),"#7a5a3a")],d);return s},temple(){const s=S(),a="#4a2814";He(s,[pe(Re(20,6,20,0,-2.6),"#b8a890"),...[0,1,2,3].map(b=>pe(Re(18-b*2.6,.8,18-b*2.6,0,.8+b*.8),"#c9b69a"))],c),He(s,[pe(Re(6,3.8,6,0,5.5),"#fff"),pe(Re(4.4,3.6,4.4,0,10.4),"#fff"),pe(Re(3,3,3,0,14.6),"#fff")],C);const p=[[5.7,2.3,2.2,7.1],[4.3,1.6,1.9,11.7],[3,.25,2.4,15.7]];He(s,p.map(([b,O,g,D])=>pe(Jn(b,O,g,D),"#9c4a30",3)),A),He(s,p.map(([b,O,g,D])=>pe(Jn(b-.05,O,g*.3,D-.12),"#3a1d0e",1)),A);const P=[];for(const[b,O,g,D]of[[3,6.9,5.2,4],[2.2,11.4,3.9,3],[1.5,15.4,2.6,3]])for(let k=0;k<4;k++)for(let H=0;H<D;H++){const B=(H/(D-1)*2-1)*b*.95,Z=Math.hypot(g-b,1.6);P.push(pe(new wt(.17,Z,.17).rotateX(Math.atan2(g-b,1.6)).translate(B,O-.5,(b+g)/2-.1).rotateY(k*Math.PI/2),"#7a4420"))}for(let b=0;b<4;b++){P.push(pe(Re(1.7,2.6,.25,0,4.9,3.02).rotateY(b*Math.PI/2),a),pe(Re(2.6,.3,.4,0,6.3,3.05).rotateY(b*Math.PI/2),a));for(const O of[-1,1])P.push(pe(Re(.3,3.6,.3,O*4.1,5.4,4.1).rotateY(b*Math.PI/2),a)),P.push(pe(Re(1,1.2,.2,O*1.1,10.4,2.22).rotateY(b*Math.PI/2),a))}return He(s,P,T),He(s,[new wt(1,2,.1).translate(0,4.7,3.17),Xe(.5,.7,.3,18.2),new kt(.5,16,10).translate(0,18.7,0),Xe(.04,.3,1.5,19.7,10),Xe(.6,.6,.05,19.6)],m),He(s,[-1,1].flatMap(b=>[pe(Re(1,1,1.6,b*2.2,3.4-.6,8.6),"#a8987e"),pe(new kt(.55,12,10).scale(1,1.2,1).translate(b*2.2,4,8.9),"#a8987e"),pe(new kt(.38,12,10).translate(b*2.2,4.8,9.2),"#a8987e")]),c),He(s,[Xe(.35,.55,.8,3.4)],m).position.set(4.6,0,8.4),He(s,[pe(Re(.15,3,.15,3.9,3.2,8.4),a),pe(Re(.15,3,.15,5.3,3.2,8.4),a),pe(Re(1.8,.2,.3,4.6,4.7,8.4),a)],T),s},tower(){const s=S(),a="#f4f0e6",p=[pe(Xe(6.5,7,6,-2,32),"#cbbfa8")];let P=1;for(let E=0;E<9;E++){const b=3.7-E*.2;p.push(pe(Xe(b-.16,b,3.6,P+1.8,32),a),pe(Xe(b+.25,b+.1,.3,P+3.6,32),"#d9cfbd"));for(let O=0;O<8;O++)p.push(pe(new wt(.5,1.2,.2).translate(0,P+1.8,b-.06).rotateY(O*Math.PI/4),"#3a2c22"));P+=3.7}return p.push(pe(Xe(2.9,2.6,.5,P+.2,32),a)),He(s,p,d),He(s,[Xe(1.5,1.6,1.4,P+1),new kt(1.6,24,12,0,7,0,1.57).translate(0,P+1.7,0),Xe(.03,.35,3,P+4.6,10)],m),s},wheels(s){const a=S();He(a,[pe(Re(1.6,2,13,0,0),"#b7a88e"),pe(Re(.3,1.8,13,s*.6,1.8),"#b7a88e")],c),He(a,[pe(Re(2.3,.15,13.6,0,3),"#5a3018"),...[-6.3,-3.1,0,3.1,6.3].map(p=>pe(Re(.16,2,.16,-s*.7,2,p),"#5a3018"))],T);for(let p=0;p<9;p++){const P=He(a,[Xe(.36,.36,1,0,18),Xe(.4,.4,.06,.5),Xe(.4,.4,.06,-.5),Xe(.04,.04,1.5,0,6)],m);P.position.set(-s*.3,1.85,-5.6+p*1.4),M.push(b=>{P.rotation.y=b*1.6+p}),He(a,[Xe(.37,.37,.3,0,18)],r({color:10691102,roughness:.5}),!1).position.copy(P.position)}return a},gate(s,a,p){const P=S(),E=[],b=[];for(const H of[-1,1])E.push(pe(Re(1.8,11,1.8,H*s,2.4),"#fff")),b.push(pe(Jn(1.9,.15,1.2,9.2,.3).translate(H*s,0,0),"#9c4a30",3));He(P,E,C),He(P,[...[-1,1].flatMap(H=>[pe(Re(2.2,.35,2.2,H*s,7.9),"#5a3018"),pe(Re(2.3,.5,2.3,H*s,.5),"#5a3018")]),pe(Re(s*2+1.4,.4,1.3,0,9.1),"#5a3018"),pe(Re(s*2,.3,.9,0,5.75),"#5a3018")],T);{const H=s+1.2,B=(Z,Y,ee,_e)=>{const Me=new pa([[-ee,0],[ee,0],[ee*.3,_e*.55],[0,_e],[-ee*.3,_e*.55]].map(ye=>new St(...ye)));return new ha(Me,{depth:Y*2,bevelEnabled:!1}).translate(0,Z,-Y).rotateY(Math.PI/2)};b.push(pe(B(9.3,H,1.9,1.5),"#9c4a30",3),pe(B(10.9,s*.45,1.4,1.5),"#9c4a30",3))}He(P,b,A),He(P,[-1,0,1].map(H=>Xe(.03,.22,1.2,H?10.9:12.9,10).translate(H*s*(H?1:0),0,0)),m);const O=Vt(2048,384,(H,B,Z)=>{const Y=H.createLinearGradient(0,0,0,Z);Y.addColorStop(0,"#c8242f"),Y.addColorStop(1,"#93141f"),H.fillStyle=Y,H.fillRect(0,0,B,Z),H.strokeStyle="#ffd34d",H.lineWidth=12,H.strokeRect(12,12,B-24,Z-24),H.drawImage(ai.logo,48,56,272,272),H.drawImage(ai.logo,B-320,56,272,272),H.textAlign="center",H.textBaseline="middle",H.fillStyle="#fff",Xt(H,a,B/2,150,1300,176,800),H.fillStyle="#ffe08a",Xt(H,p,B/2,302,1300,92,700)}),g=r({map:O,roughness:.6});e&&(g.emissive.set(16777215),g.emissiveMap=O,g.emissiveIntensity=.5);const D=r({color:3808528}),k=new pt(new wt(s*2-1.8,3,.5),[D,D,D,D,g,g]);return k.position.y=7.4,k.castShadow=!0,P.add(k),P},board(s=9,a=3){const p=S(),P=s/2,E=new pt(new nn(s,P),_);return E.position.set(0,a+P/2,.16),E.castShadow=!0,p.add(E),He(p,[pe(Re(s+.3,.16,.2,0,a),"#40464b"),pe(Re(s+.3,.16,.2,0,a+P),"#40464b"),pe(Re(s,P,.06,0,a+P/2),"#565d63"),...[-.36,.36].flatMap(b=>[pe(Re(.24,a+P+5,.24,s*b,(a+P-5)/2,-.2),"#40464b"),pe(new wt(.14,a+P,.14).rotateX(.45).translate(s*b,(a+P)*.36,-1.6),"#40464b")])],d),p},sign(s,a,p){const P=S(),E=new pt(new nn(2.8,1.4),r({map:Jd(s,a,p),roughness:.45,side:Tt,emissive:16777215,emissiveIntensity:0}));return e&&(E.material.emissiveMap=E.material.map,E.material.emissiveIntensity=.3),E.position.set(0,2.9,.08),E.castShadow=!0,P.add(E),He(P,[pe(Xe(.06,.06,5,1,8).translate(-.9,0,0),"#8e9499"),pe(Xe(.06,.06,5,1,8).translate(.9,0,0),"#8e9499")],d),P},flags(s){const a=S();He(a,[-1,1].flatMap(p=>[-9,0,9].map(P=>pe(Xe(.09,.14,14,4,8).translate(p*s,0,P),"#6e4f33"))),T);for(const[p,P]of[[-9,-9],[-9,0],[0,0],[0,9],[9,9],[9,0]])u(a,f(-s,10.6,p),f(s,10.6,P),1.7);return a},hanging(s){const a=S(),p=s/2,P=g=>4*(g/p)**2,E=g=>1.4+8*(g/p)**2,b=(g,D,k)=>pe(new ua(new da(Array.from({length:13},(H,B)=>f(D,g(-p+B*s/12),-p+B*s/12))),36,k,5),"#4b5055");He(a,[-.9,.9].flatMap(g=>[b(E,g,.06),b(P,g,.05)]).concat(...[-p,p].map(g=>[-1.3,1.3].map(D=>pe(Re(.9,26,.9,D,-2.6,g),"#a89c88")))),d);const O=[];for(let g=-p;g<p;g+=.5)O.push(pe(Re(1.8,.07,.4,0,P(g),g),"#a07b50"));for(let g=-p;g<p;g+=1.6)for(const D of[-.9,.9])O.push(pe(Re(.03,E(g)-P(g),.03,D,(E(g)+P(g))/2,g),"#888"));return He(a,O,T),u(a,f(1,9.6,-p),f(1,9.6,p),7.4,.6),a},raft(){const s=S(),a=r({color:14168863,roughness:.45}),p=new da([[1.5,-3],[1.6,0],[1.4,2.6],[0,3.9],[-1.4,2.6],[-1.6,0],[-1.5,-3],[0,-3.8]].map(([E,b])=>f(E,.45+Math.max(0,Math.abs(b)-2)*.28,b)),!0);He(s,[new ua(p,60,.48,12,!0),...[-1.4,0,1.4].map(E=>new Un(.33,.33,2.8,12).rotateZ(Math.PI/2).translate(0,.55,E))],a),He(s,[pe(Re(2.6,.1,6,0,.25),"#33383c"),...[[-1,-1,.5],[1,.6,-.5],[-1,1.8,.4]].flatMap(([E,b,O])=>[pe(new Un(.03,.03,2,6).rotateZ(1*E+O*.2).translate(E*1.6,1.1,b),"#d9b36a"),pe(Re(.28,.5,.05,E*2.5,.6,b),"#e8c93a")]),pe(Xe(.05,.05,3.4,1.8,8),"#888f95")],d);const P=new pt(new nn(3.2,1.6),_);return P.position.set(0,2.9,0),P.rotation.y=Math.PI/2,s.add(P),s},heli(){const s=S(),a=new kt(1,24,16).scale(1,1.05,1.9),p=r({color:13116463,roughness:.3,metalness:.2}),P=new Xo({color:659992,roughness:.05,clearcoat:1});He(s,[a,new Un(.16,.4,4.2,12).rotateX(Math.PI/2).translate(0,.35,-3.4),Re(.1,1.3,.8,0,.9,-5.3),Re(1.5,.07,.4,0,.4,-4.8)],p),He(s,[new kt(.99,20,12).scale(.93,.82,1.2).translate(0,.16,.86)],P),He(s,[-1,1].flatMap(D=>[Re(.08,.08,3.2,D*.95,-1.5,.1),Re(.06,.7,.06,D*.8,-1.2,1),Re(.06,.7,.06,D*.8,-1.2,-.8)]).concat(Xe(.08,.08,.6,1.25)),r({color:2303787,metalness:.6}));const E=new pt(new nn(1.7,.85),_);for(const D of[1,-1]){const k=E.clone();k.position.set(D*1.02,.05,-.35),k.rotation.y=D*Math.PI/2,s.add(k)}const b=S();He(b,[Re(.28,.03,9),Re(9,.03,.28)],r({color:1711392}),!1),b.position.y=1.55;const O=new pt(new qo(4.5,40).rotateX(-Math.PI/2),new Yo({color:2236962,transparent:!0,opacity:.13,side:Tt,depthWrite:!1}));b.add(O);const g=He(s,[Re(.06,1.5,.12),Re(.06,.12,1.5)],r({color:1711392}),!1);return g.position.set(.15,.9,-5.3),s.add(b),s.userData={rotor:b,tail:g},s}};function U(s){const a=(O,g,D)=>{const[k,H]=Zd(O,g,D);return r({map:k,emissiveMap:H,emissive:16777215,emissiveIntensity:e?1.6:0})},p=pe(Re(1,1,1),"#fff")&&r({map:t,color:9278105}),P=r({map:t,color:13352100}),E=r({color:12170152,map:t}),b=(O,g,D,k)=>{const H=En(new wt(O,g,D).translate(0,g/2,0)),B=[],Z=[pe(Re(O+.5,6,D+.5,0,-2.6),"#fff")];if(k){const ee=new pa([[-D/2-k,-.25],[D/2+k,-.25],[D/2+k,0],[0,D*.36],[-D/2-k,0]].map(_e=>new St(..._e)));B.push(pe(new ha(ee,{depth:O+k*2,bevelEnabled:!1}).translate(0,g,-O/2-k).rotateY(Math.PI/2),"#fff",3))}else B.push(pe(Re(O+.6,.35,D+.6,0,g+.1),"#fff"),pe(Re(O+.3,.9,.2,0,g+.6,D/2),"#fff"),pe(Re(O+.3,.9,.2,0,g+.6,-D/2),"#fff"),pe(Re(.2,.9,D,O/2,g+.6),"#fff"),pe(Re(.2,.9,D,-O/2,g+.6),"#fff"),pe(Re(2.4,2.2,2.4,O*.22,g+1.2,-D*.2),"#fff"),pe(Xe(.7,.7,1.4,g+3,14).translate(O*.22,0,-D*.2),"#222"));const Y=[H,oi(B.map(En)),Z[0]].map(ee=>(ee=En(ee),ee.deleteAttribute("color"),ee));return oi(Y,!0)};return s?[["brick",4,4,11,13.5,9,0],["#d8c39a",5,4,10,16.5,9,0],["#a9c0b4",4,3,9,13.5,9,0],["#cf9a7c",6,4,11,19.5,9,0],["brick",3,4,12,10,9,1.1],["#e6dfcf",5,3,9,16,9,0]].map(([O,g,D,k,H,B,Z])=>({geo:b(k,H,B,Z),mats:[a(O,g,D),Z?F:E,P],w:k,h:H,d:B})):[["#c9793f",2,3,8,5.4,5.2,.9],["#e9e0cc",2,3,8.6,5.4,5.4,.9],["brick",2,3,8,5.8,5.4,.9]].map(([O,g,D,k,H,B,Z])=>({geo:b(k,H,B,Z),mats:[a(O,g,D),p,P],w:k,h:H,d:B}))}const F=r({map:A.map,color:10242608});return W.shop=()=>{const s=S(),a=U(!1)[1],p=new pt(a.geo,a.mats);p.castShadow=p.receiveShadow=!0,s.add(p);const P=W.sign("चिया पसल","Tea shop","#8e2a1c");return P.children[0].position.set(0,3,3.6),s.add(P.children[0]),He(s,[pe(Re(8,.12,2.2,0,2.5,3.8),"#7a5230"),...[-3.8,3.8].map(E=>pe(Re(.14,4,.14,E,.6,4.7),"#5a3a22")),pe(Re(2.2,.8,.6,1.6,.4,3.7),"#6b4526"),pe(Re(1.8,.1,.5,-1.8,.5,4.2),"#8a6238")],T),s},{make:W,houses:U,waves:M,board:_,stone:c,wood:T,paint:d,gold:m,lampMat:N,stoneMap:t,plankMap:i,flagLine:u,tint:pe,box:Re,cyl:Xe}}export{Bn as P,tu as W,iu as a,Re as b,nu as c,Xe as d,Vt as e,Xt as f,li as g,oi as m,Jn as s,pe as t};
