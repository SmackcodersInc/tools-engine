<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
	exit; // Exit if accessed directly


class LangIT
{
	private static $italy_instance = null, $media_instance;

	public static function getInstance()
	{
		if (LangIT::$italy_instance == null) {
			LangIT::$italy_instance = new LangIT;
			return LangIT::$italy_instance;
		}
		return LangIT::$italy_instance;
	}

	public static function contents()
	{
		$response = array(
			'ImportUpdate' => 'Importare / Aggiornare',
		);
		return $response;
	}
}
