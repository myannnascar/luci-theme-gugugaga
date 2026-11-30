#
# Copyright (C) 2026 gugugaga contributors
#
# This is free software, licensed under the Apache License, Version 2.0.
#

include $(TOPDIR)/rules.mk

LUCI_TITLE:=Gugugaga Theme (Liquid Glass)
LUCI_DEPENDS:=+luci-base
PKG_LICENSE:=Apache-2.0

define Package/luci-theme-gugugaga/postrm
#!/bin/sh
[ -n "$${IPKG_INSTROOT}" ] || {
	uci -q delete luci.themes.Gugugaga
	uci commit luci
}
endef

include ../../luci.mk

# call BuildPackage - OpenWrt buildroot signature
