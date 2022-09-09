/*
 * Sonar Message Broker plugin
 * Copyright (C) 2012 Richard Huegill
 * info@bettercoingtools.com
 *
 * This software is copyrighted. You can not make copies, alter or dissassemble.
 */
'use strict';

window.chartColors = {
	red: 'rgb(255, 99, 132)',
	red2: 'rgb(255, 0, 0)',
	red3: 'rgb(204, 0, 0)',
	orange: 'rgb(255, 159, 64)',
	gold: 'rgb(255, 215, 0)',
	yellow: 'rgb(255, 205, 86)',
	yellow2: 'rgb(255, 230, 153)',
	green: 'rgb(75, 192, 192)',
	blue: 'rgb(54, 162, 235)',
	blue2: 'rgb(0, 102, 153)',
	purple: 'rgb(153, 102, 255)',
	grey: 'rgb(201, 203, 207)',
	grey2: 'rgb(224, 224, 224)',
	grey3: 'rgb(64, 64, 64)',
	teal: 'rgb(0, 128, 128)',
	teal2: 'rgb(0, 0, 128)',
	lime: 'rgb(0, 255, 0)',
	aqua: 'rgb(0, 255, 255)',
	magenta: 'rgb(255, 0, 255)',
	wheat: 'rgb(245, 222, 179)',
	tan: 'rgb(210, 180, 140)',
	pink: 'rgb(255, 192, 203)',
	olive: 'rgb(107, 142, 35)',
	olive2: 'rgb(102, 153, 153)',
	other1: 'rgb(222, 98, 96)',
	other2: 'rgb(221, 98, 130)',
	other3: 'rgb(190, 98, 130)',
	other4: 'rgb(190, 98, 150)',
	maroon: 'rgb(128, 0, 0)'
};

(function(global) {
	var MONTHS = [
		'January',
		'February',
		'March',
		'April',
		'May',
		'June',
		'July',
		'August',
		'September',
		'October',
		'November',
		'December'
	];

	var COLORS = [
		'#4dc9f6',
		'#f67019',
		'#f53794',
		'#537bc4',
		'#acc236',
		'#166a8f',
		'#00a950',
		'#58595b',
		'#8549ba'
	];

	var Samples = global.Samples || (global.Samples = {});
	var Color = Chart.helpers.color;

	function applyDefaultNumbers(config) {
		var cfg = config || {};
		cfg.min = cfg.min || 0;
		cfg.max = cfg.max || 1;
		cfg.from = cfg.from || [];
		cfg.count = cfg.count || 8;
		cfg.decimals = cfg.decimals || 8;
		cfg.continuity = cfg.continuity || 1;

		return cfg;
	}

	Samples.utils = {
		// Adapted from http://indiegamr.com/generate-repeatable-random-numbers-in-js/
		srand: function(seed) {
			this._seed = seed;
		},

		rand: function(min, max) {
			var seed = this._seed;
			min = min === undefined ? 0 : min;
			max = max === undefined ? 1 : max;
			this._seed = (seed * 9301 + 49297) % 233280;
			return min + (this._seed / 233280) * (max - min);
		},

		numbers: function(config) {
			var cfg = applyDefaultNumbers(config);
			var dfactor = Math.pow(10, cfg.decimals) || 0;
			var data = [];
			var i, value;

			for (i = 0; i < cfg.count; ++i) {
				value = (cfg.from[i] || 0) + this.rand(cfg.min, cfg.max);
				if (this.rand() <= cfg.continuity) {
					data.push(Math.round(dfactor * value) / dfactor);
				} else {
					data.push(null);
				}
			}

			return data;
		},

		labels: function(config) {
			var cfg = config || {};
			var min = cfg.min || 0;
			var max = cfg.max || 100;
			var count = cfg.count || 8;
			var step = (max - min) / count;
			var decimals = cfg.decimals || 8;
			var dfactor = Math.pow(10, decimals) || 0;
			var prefix = cfg.prefix || '';
			var values = [];
			var i;

			for (i = min; i < max; i += step) {
				values.push(prefix + Math.round(dfactor * i) / dfactor);
			}

			return values;
		},

		months: function(config) {
			var cfg = config || {};
			var count = cfg.count || 12;
			var section = cfg.section;
			var values = [];
			var i, value;

			for (i = 0; i < count; ++i) {
				value = MONTHS[Math.ceil(i) % 12];
				values.push(value.substring(0, section));
			}

			return values;
		},

		color: function(index) {
			return COLORS[index % COLORS.length];
		},

		transparentize: function(color, opacity) {
			var alpha = opacity === undefined ? 0.5 : 1 - opacity;
			return Color(color).alpha(alpha).rgbString();
		}
	};

	// DEPRECATED
	window.randomScalingFactor = function() {
		return Math.round(Samples.utils.rand(-100, 100));
	};

	// INITIALIZATION

	Samples.utils.srand(Date.now());

	// Google Analytics
	/* eslint-disable */
	if (document.location.hostname.match(/^(www\.)?chartjs\.org$/)) {
		(function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
		(i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
		m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
		})(window,document,'script','//www.google-analytics.com/analytics.js','ga');
		ga('create', 'UA-28909194-3', 'auto');
		ga('send', 'pageview');
	}
	/* eslint-enable */

}(this));